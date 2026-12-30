// Multi-touch virtual joystick, drag camera look, buttons, and keyboard controls

export function createControls(canvas) {
  const keys = {};
  const state = {
    moveX: 0,
    moveY: 0,
    camDeltaX: 0,
    camDeltaY: 0,
    jumpHeld: false,
    jumpPressed: false,
    thrustHeld: false,
    boostHeld: false,
    brakeHeld: false,
    sprintHeld: false,
    actionPressed: false,
  };

  // Keyboard bindings
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
    if (!keys[k]) {
      if (k === ' ') state.jumpPressed = true;
      if (k === 'e' || k === 'f') state.actionPressed = true;
    }
    keys[k] = true;
  });
  window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
  });

  // Virtual Joystick (multi-touch safe)
  const joyEl = document.getElementById('joystick');
  const stickEl = document.getElementById('stick');
  let joyId = null;
  let joyX = 0;
  let joyY = 0;

  function updateJoy(clientX, clientY) {
    const r = joyEl.getBoundingClientRect();
    const dx = clientX - (r.left + r.width / 2);
    const dy = clientY - (r.top + r.height / 2);
    const maxR = Math.max(30, r.width * 0.36);
    const len = Math.hypot(dx, dy);
    const scale = len > maxR ? maxR / len : 1;
    joyX = (dx * scale) / maxR;
    joyY = (dy * scale) / maxR;
    stickEl.style.transform = `translate(${dx * scale}px, ${dy * scale}px)`;
  }

  function resetJoy() {
    joyId = null;
    joyX = 0;
    joyY = 0;
    stickEl.style.transform = 'translate(0px, 0px)';
  }

  joyEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    joyId = e.pointerId;
    joyEl.setPointerCapture(e.pointerId);
    updateJoy(e.clientX, e.clientY);
  });
  joyEl.addEventListener('pointermove', (e) => {
    if (e.pointerId === joyId) updateJoy(e.clientX, e.clientY);
  });
  joyEl.addEventListener('pointerup', (e) => { if (e.pointerId === joyId) resetJoy(); });
  joyEl.addEventListener('pointercancel', (e) => { if (e.pointerId === joyId) resetJoy(); });
  joyEl.addEventListener('lostpointercapture', resetJoy);

  // Free Camera Drag Look on canvas (works with touch or mouse drag!)
  let lookId = null;
  let lastLookX = 0;
  let lastLookY = 0;

  canvas.addEventListener('pointerdown', (e) => {
    if (lookId !== null) return;
    lookId = e.pointerId;
    lastLookX = e.clientX;
    lastLookY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lookId) return;
    const dx = e.clientX - lastLookX;
    const dy = e.clientY - lastLookY;
    lastLookX = e.clientX;
    lastLookY = e.clientY;
    state.camDeltaX += dx;
    state.camDeltaY += dy;
  });
  function endLook(e) {
    if (e.pointerId === lookId) lookId = null;
  }
  canvas.addEventListener('pointerup', endLook);
  canvas.addEventListener('pointercancel', endLook);
  canvas.addEventListener('lostpointercapture', () => { lookId = null; });

  // Helper to bind touch-hold buttons cleanly
  function bindHold(el, prop, onDown) {
    let activeId = null;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      activeId = e.pointerId;
      el.setPointerCapture(e.pointerId);
      el.classList.add('active');
      state[prop] = true;
      if (onDown) onDown();
    });
    const end = (e) => {
      if (e.pointerId !== undefined && e.pointerId !== activeId) return;
      activeId = null;
      el.classList.remove('active');
      state[prop] = false;
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', () => {
      activeId = null;
      el.classList.remove('active');
      state[prop] = false;
    });
  }

  bindHold(document.getElementById('jump-btn'), 'jumpHeld', () => {
    state.jumpPressed = true;
  });
  bindHold(document.getElementById('thrust-btn'), 'thrustHeld');
  bindHold(document.getElementById('boost-btn'), 'boostHeld');
  bindHold(document.getElementById('brake-btn'), 'brakeHeld');

  function sample() {
    const kbX = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
    const kbY = (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);

    state.moveX = Math.abs(joyX) > 0.05 ? joyX : kbX;
    state.moveY = Math.abs(joyY) > 0.05 ? joyY : kbY;
    state.kbJump = Boolean(keys[' ']);
    state.kbBoost = Boolean(keys['shift']);
    state.kbBrake = Boolean(keys['q'] || keys['c']);
    state.sprintHeld = Boolean(keys['shift']);
    return state;
  }

  function consumeDeltas() {
    const dx = state.camDeltaX;
    const dy = state.camDeltaY;
    const jp = state.jumpPressed;
    const ap = state.actionPressed;
    state.camDeltaX = 0;
    state.camDeltaY = 0;
    state.jumpPressed = false;
    state.actionPressed = false;
    return { dx, dy, jumpPressed: jp, actionPressed: ap };
  }

  return { state, sample, consumeDeltas };
}
