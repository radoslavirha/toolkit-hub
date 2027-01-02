---
'@radoslavirha/tsed-auth': patch
---

`@Authenticate` and `@RequireRoles` on a controller that extends another now hold on its inherited routes too. A role of the subclass was not asked for there, guarding a subclass of an unguarded base answered `500`, and the OpenAPI answers of a subclass also showed up on the parent and its other subclasses.
