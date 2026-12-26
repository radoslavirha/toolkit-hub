---
'@radoslavirha/tsed-platform': major
---

An HTTP exception with a `data` property answers with it. Declare the property in a subclass, name the class in
`@Returns`, and OpenAPI describes it too. The model of `data` is applied, so `@Ignore` and `@Name` hold.

New peer dependency: `@tsed/json-mapper`. Check that no exception of yours has a `data` property that the client may not
read.
