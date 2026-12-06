// Email is assembled at runtime from data parts — never written as one string
// in the page source. The textarea path covers browsers without the async API.
export function assembleEmail(parts) {
  if (!Array.isArray(parts) || parts.length === 0) return '';
  if (parts.length === 2) return `${parts[0]}@${parts[1]}`;
  return parts.join(' ');
}

export async function copyText(value) {
  if (!value) return;
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'absolute';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}
