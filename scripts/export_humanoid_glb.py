import json
import math
from pathlib import Path

import bpy


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public" / "models" / "HUMANOID.blend"
TARGET = ROOT / "public" / "models" / "humanoid.glb"
REPORT = ROOT / "public" / "models" / "humanoid-export-report.json"


def iter_materials(obj):
    for slot in getattr(obj, "material_slots", []):
        if slot.material:
            yield slot.material


def looks_like_helper(obj):
    name = obj.name.lower()
    if name in {"floor", "env"} or name.startswith("cs_"):
        return True
    for mat in iter_materials(obj):
        mat_name = mat.name.lower()
        if mat_name in {"floor", "env"} or mat_name.startswith("cs_solid") or mat_name.startswith("cs_buttons"):
            return True
    return False


def main():
    bpy.ops.wm.open_mainfile(filepath=str(SOURCE))

    mesh_count = 0
    triangle_count = 0
    armature_count = 0
    bone_count = 0
    material_names = set()
    helper_names = []

    for obj in bpy.context.scene.objects:
        obj.select_set(False)
        if obj.type == "MESH":
            mesh_count += 1
            for mat in iter_materials(obj):
                material_names.add(mat.name)

            if looks_like_helper(obj):
                obj.hide_viewport = True
                obj.hide_render = True
                helper_names.append(obj.name)
                continue

            obj.select_set(True)
            bpy.context.view_layer.objects.active = obj

            for poly in obj.data.polygons:
                triangle_count += max(1, len(poly.vertices) - 2)

        elif obj.type == "ARMATURE":
            armature_count += 1
            bone_count += len(obj.data.bones)
            obj.select_set(True)
            obj.hide_render = False
            obj.hide_viewport = False

    # Keep the real rig hierarchy intact; only make normals/web export hygiene predictable.
    for obj in bpy.context.selected_objects:
        if obj.type == "MESH":
            bpy.context.view_layer.objects.active = obj
            for poly in obj.data.polygons:
                poly.use_smooth = True

    bpy.ops.export_scene.gltf(
        filepath=str(TARGET),
        export_format="GLB",
        use_selection=True,
        export_apply=False,
        export_texcoords=True,
        export_normals=True,
        export_tangents=True,
        export_materials="EXPORT",
        export_image_format="AUTO",
        export_keep_originals=False,
        export_skins=True,
        export_animations=True,
        export_extras=True,
        export_cameras=False,
        export_lights=False,
        export_yup=True,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
        export_draco_color_quantization=10,
    )

    REPORT.write_text(
        json.dumps(
            {
                "source": str(SOURCE),
                "target": str(TARGET),
                "meshCount": mesh_count,
                "estimatedTriangleCountBeforeCompression": triangle_count,
                "armatureCount": armature_count,
                "boneCount": bone_count,
                "materialCount": len(material_names),
                "materials": sorted(material_names),
                "hiddenHelpers": sorted(helper_names),
            },
            indent=2,
        ),
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
