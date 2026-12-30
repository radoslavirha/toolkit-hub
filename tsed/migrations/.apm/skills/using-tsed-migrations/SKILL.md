---
name: using-tsed-migrations
description: Use when changing the shape of data that a Ts.ED service has stored in MongoDB or PostgreSQL, adding an index or a table, writing or reviewing a migration, adding the `migrate up` command to an app, or debugging a pod that refuses to start because the database is behind or has drifted - in any repo that depends on @radoslavirha/tsed-migrations. Helps to choose between migration and reconciler, and says what makes a migration safe to deploy.
---

# Using @radoslavirha/tsed-migrations

`node_modules/@radoslavirha/tsed-migrations/README.md` has the set-up of an app, both engines and their limits.

## Migration or reconciler

| The change | Use |
|---|---|
| Stored data gets another shape, a table or a column is added, an index is dropped | a migration: a numbered file, run once |
| The code or the configuration declares what has to exist, such as the indexes of a model | a `Reconciler`: compares and creates what is missing, each time |

For the indexes that Mongoose models declare, `MongoIndexReconciler` is there. It never drops one, so dropping is a migration.

## Write a migration

- **Keep the running version working.** Pods of the old version still serve while the migration runs, and after it. Add
  first, and remove in a later release what no running version reads any more. There is no `down`: the way back is the
  next migration.
- **Import nothing from the app:** no model, no DTO, no enum. They change later, and the migration has to do the same then as
  today. Write literals, and declare the shape that it needs in the file.
- **Make it safe to run twice.** Without transactions an interrupted migration starts again from the top. Filter for what is
  not done yet, such as `{ archived: { $exists: false } }`.
- **Name it so that it sorts last,** and look again after merging the base branch. One that sorts before an applied one
  fails the run.
- **Never rename or edit a merged one.** The name is what the database has recorded.
- **Test it against a real database:** put data of the old shape in, run it, check the new shape, and run it once more.

## Wire the app

- **The command must not import the boot step.** Loading the injector runs every `$onInit`, and in `VERIFY` the command
  would refuse to start before it applied anything. Take care with barrel files that export both.
- **Share one service for the engine and the reconcilers** between the boot step and the command, so that they cannot
  disagree about what belongs to the database.
- **The migrations have to be in the build.** A folder that is missing counts as "no migrations", with a warning only.
  After a change to the build look for the files in `dist/`.
- **Set `autoIndex: false` in Mongoose.** Otherwise a pod in `VERIFY` creates indexes itself.

## Find the fault

| Error | Means |
|---|---|
| `MigrationsBehindError` | the command did not run, or not with this version |
| `ReconcileDriftError` | something declared is missing or different, and the error says what. Run the command |
| `MigrationOrderError` | a new file sorts before an applied one. Rename the new one |

A database that is ahead of the app is accepted, for a rollback.
