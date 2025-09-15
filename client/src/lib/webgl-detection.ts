// WebGL capability detection utility
export function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    
    if (gl && typeof gl.getParameter === 'function') {
      console.log('WebGL detected:', {
        vendor: gl.getParameter(gl.VENDOR),
        renderer: gl.getParameter(gl.RENDERER),
        version: gl.getParameter(gl.VERSION),
        maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE),
        maxViewport: gl.getParameter(gl.MAX_VIEWPORT_DIMS)
      });
      return true;
    }
  } catch (error) {
    console.warn('WebGL detection failed:', error);
  }
  
  console.log('WebGL not supported - falling back to 2D mode');
  return false;
}

export function detectWebGLPlus(): { webgl2: boolean; extensions: string[] } {
  try {
    const canvas = document.createElement('canvas');
    const gl2 = canvas.getContext('webgl2') as WebGL2RenderingContext | null;
    const gl = (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    
    const extensions: string[] = [];
    if (gl) {
      const supportedExtensions = gl.getSupportedExtensions();
      if (supportedExtensions) {
        extensions.push(...supportedExtensions);
      }
    }
    
    return {
      webgl2: !!gl2,
      extensions
    };
  } catch (error) {
    console.warn('WebGL+ detection failed:', error);
    return { webgl2: false, extensions: [] };
  }
}