// Utility function để xoá phông hình ảnh tự động
export async function removeImageBackground(imageUrl) {
  try {
    // Sử dụng remove.bg API
    const API_KEY = 'bkrm3Hzw3uNxJYVfb7zHxBZJ'; // API key miễn phí remove.bg
    
    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-API-Key': API_KEY
      },
      body: new FormData(
        new Blob([imageUrl], { type: 'application/octet-stream' })
      )
    });

    if (response.ok) {
      const blob = await response.blob();
      return URL.createObjectURL(blob);
    } else {
      console.error('Remove.bg API error:', response.statusText);
      return imageUrl; // Fallback to original
    }
  } catch (error) {
    console.error('Error removing background:', error);
    // Fallback: return URL và dùng CSS filter
    return imageUrl;
  }
}

// Phương pháp 2: Dùng Canvas để xoá phông đơn giản (dựa vào color similarity)
export function removeBackgroundWithCanvas(imageUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = imageUrl;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Xoá pixel phía góc (thường là phông)
      const sampleColor = {
        r: data[0],
        g: data[1],
        b: data[2]
      };

      // Loại bỏ các pixel gần giống với màu phông
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        // Tính độ tương tự màu
        const colorDiff = Math.abs(r - sampleColor.r) + Math.abs(g - sampleColor.g) + Math.abs(b - sampleColor.b);
        
        if (colorDiff < 50 && a > 200) { // Nếu gần giống màu phông
          data[i + 3] = 0; // Xoá alpha
        }
      }

      ctx.putImageData(imageData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };

    img.onerror = () => {
      console.error('Error loading image');
      resolve(imageUrl);
    };
  });
}
