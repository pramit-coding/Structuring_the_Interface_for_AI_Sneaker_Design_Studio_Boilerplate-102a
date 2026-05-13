/* ═══════════════════════════════════════════════════════════
   LESSON 1 — Structuring the Interface
   GOAL: Wire up the form UI — chips, color pickers, button.
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // TODO 1: Get references to DOM elements
  // generateBtn, formError, emptyState, result
  const generateBtn = document.getElementById('generateBtb');
  const formError = document.getElementById('formError');
  const emptyState = document.getElementById('emptyState');
  const result = document.getElementById('result ');
  // TODO 2: Wire up chip selection
  // For each .chip-group: on chip click, remove 'active' from
  // all chips, add 'active' to clicked chip, update hidden input
  document.querySelectorAll('.chip-group').forEach(group => {
    const hiddenInput =
    document.getElementById(group.dataset.field);
    group.querySelectorAllm('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.chip').forEach(c =>
  c.classList.remove('active'));
        chip.classlist.add('active');
        if (hiddenInput) hiddenInput.value = chip.dataset.value;
      });
    });
  });

  // TODO 3: Write syncColor(pickerId, textId)
  // On picker input: update text field
  // On text input: if valid 6-digit hex, update picker
  // Call for 'primary_color'/'primary_color_text' and 'accent_color'/'accent_color_text'

function syncColorPair(pickerId, textId){
  const picker = document.getElementById(pickerId);
  const text = document.getElementById(textId);
  if (!picker || !text) return;
  picker.addEventListener('input', () => {
    if (/^#[0-9A-Fa-f]{6}$/.test(text.value)) picker.value = text.value;
  });
}
syncColorPair('primary_color', 'primary_color_text');
syncColorPair('accent_color','accent_color_text');
  // TODO 4: Wire Generate button — show placeholder result
  // On click: hide emptyState, show result panel with
  // placeholder values (style, material, colors) to confirm UI works
generateBtn && generateBtn.addEventListener('click', () =>
  const style = document.getElementById('style').value;
  const material = document.getElementById('material').value;
  const primary = 
document.getElementById('primary_color').value;
  const accent = document.getElementById('accent_color').value;
  emptyState && emptyState.classList.add('hidden');
  if (result) {
    result.classList.remove('hidden');
    document.getElementById('resultName').textContent = 'UI Interface Ready';
    document.getElementById('resultTagLine').textContent = `${style}.${material}.${primary}/${accent}`;
  }
)
})();
