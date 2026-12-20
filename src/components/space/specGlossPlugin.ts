import {
  Color,
  MeshPhysicalMaterial,
  SRGBColorSpace,
  type Material,
} from 'three'
import type {
  GLTFLoader,
  GLTFLoaderPlugin,
  GLTFParser,
} from 'three-stdlib'

const EXTENSION_NAME = 'KHR_materials_pbrSpecularGlossiness'

type NamedGLTFLoaderPlugin = GLTFLoaderPlugin & {
  name: string
}

export function extendLoader(loader: GLTFLoader) {
  loader.register((parser: GLTFParser): NamedGLTFLoaderPlugin => ({
    name: EXTENSION_NAME,
    getMaterialType(materialIndex: number): typeof Material | null {
      const material = parser.json.materials?.[materialIndex]
      return material?.extensions?.[EXTENSION_NAME]
        ? MeshPhysicalMaterial
        : null
    },
    extendMaterialParams(materialIndex, materialParams) {
      const material = parser.json.materials?.[materialIndex]
      const extension = material?.extensions?.[EXTENSION_NAME]
      if (!extension) return null

      const pending: Promise<void>[] = []
      if (Array.isArray(extension.diffuseFactor)) {
        const [red, green, blue, alpha] = extension.diffuseFactor
        materialParams.color = new Color().setRGB(
          red,
          green,
          blue,
          SRGBColorSpace,
        )
        materialParams.opacity = alpha
      }
      if (extension.diffuseTexture) {
        pending.push(
          parser
            .assignTexture(
              materialParams,
              'map',
              extension.diffuseTexture,
            )
            .then(() => {
              materialParams.map.colorSpace = SRGBColorSpace
            }),
        )
      }

      if (Array.isArray(extension.specularFactor)) {
        const [red, green, blue] = extension.specularFactor
        materialParams.metalness = (red + green + blue) / 3
      }
      if (typeof extension.glossinessFactor === 'number') {
        materialParams.roughness = 1 - extension.glossinessFactor
      }

      return Promise.all(pending)
    },
  }))
}
