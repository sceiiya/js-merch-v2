export function formatPeso(amount: number): string {
  return `₱ ${amount.toLocaleString()}`;
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

export function productImageSrc(photo: string | null | undefined): string {
  if (!photo) return '/images/sampleshirt.svg';
  if (photo.startsWith('data:') || photo.startsWith('/') || photo.startsWith('http')) {
    return photo;
  }
  if (photo.endsWith('.svg')) {
    return `/images/${photo}`;
  }
  return `/images/products/${photo}`;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
