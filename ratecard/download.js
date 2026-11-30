const dialog = document.querySelector('dialog');
const form = dialog.querySelector('form');
const password = document.querySelector('#password');
const notice = document.querySelector('#notice');
const unlock = document.querySelector('#unlock');
let activeRequest;

for (const button of document.querySelectorAll('button[data-file]')) {
  button.addEventListener('click', () => {
    dialog.dataset.file = button.dataset.file;
    document.querySelector('#doc-title').textContent = document.getElementById(button.getAttribute('aria-describedby')).textContent;
    notice.textContent = '';
    unlock.disabled = false;
    dialog.showModal();
    password.focus();
  });
}

document.querySelector('#cancel').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  activeRequest?.abort();
  form.reset();
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (unlock.disabled) return;
  const request = new AbortController();
  activeRequest = request;
  const file = dialog.dataset.file;
  const pass = password.value;
  unlock.disabled = true;
  notice.textContent = 'Unlocking PDF…';
  try {
    if (!window.crypto?.subtle) throw new Error('Open this page in a browser over HTTPS.');
    const response = await fetch(file + '.enc', { signal: request.signal });
    if (!response.ok) throw new Error('Download unavailable. Please try again.');
    const bytes = new Uint8Array(await response.arrayBuffer());
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt: bytes.subarray(0, 16) },
      material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
    );
    let pdf;
    try {
      pdf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(16, 28) }, key, bytes.subarray(28));
    } catch {
      throw new Error('Couldn’t unlock this PDF. Check the password and try again.');
    }
    if (request.signal.aborted || !dialog.open) return;
    const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = file === 'creative-pitch' ? 'FUTURE_Creative_Pitch_RateCard_2026.pdf' : 'FUTURE_Brand_AIGC_RateCard_2026.pdf';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    dialog.close();
  } catch (error) {
    if (request.signal.aborted) return;
    notice.textContent = error instanceof TypeError ? 'Download unavailable. Check your connection and try again.' : error.message;
    password.focus();
    password.select();
  } finally {
    if (activeRequest === request) unlock.disabled = false;
  }
});
