Drop exported 3D model files here for the `/models` page.

## Adding a project's model

1. In SolidWorks, open the part or assembly and export it: `File > Save As`,
   then pick `glTF (*.gltf)` and choose the binary `.glb` option (single
   file, keeps colors/materials — no separate texture files to manage).
2. Save the `.glb` file into this folder (`public/models/`).
3. Open `src/lib/models-data.ts` and either update an existing entry's
   `modelSrc` to match the filename, or add a new entry to the `CAD_MODELS`
   array with a `title`, `org`, `tool`, `description`, and `modelSrc`
   (`/models/your-file.glb`).

If a listed project's file isn't here yet, the `/models` page shows a
"No 3D model found" message in place of the viewer instead of failing.
