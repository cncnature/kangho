// 트레일러. 링크로 들어오면 한 번 저절로 나오고, 끝나거나 건너뛰면 첫 화면이 나온다. 다시 보려면 첫 화면의 표지를 누른다.
// 넓은 화면은 가로 영상, 세로로 든 화면은 세로 영상. 컴퓨터와 태블릿은 원본, 핸드폰은 작은 파일을 튼다
export const FILM = { wide: ['v/trailer-wide.mp4', 'v/trailer-wide-phone.mp4'], tall: ['v/trailer.mp4', 'v/trailer-phone.mp4'], cover: 'v/trailer.webp' };
/** [틀 파일, 느릴 때 바꿔 틀 작은 파일]. 손가락으로 쓰는 작은 화면이거나 데이터 절약을 켰으면 처음부터 작은 파일 */
export const filmFor = ({ touch, side, save, w, h }) => { const [big, small] = w > h ? FILM.wide : FILM.tall; return [save || (touch && side < 600) ? small : big, small]; };
/** 저절로 틀지: 이 탭에서 처음이고, 데이터 절약이나 움직임 줄이기를 켜지 않았을 때 */
export const introOk = ({ seen, save, calm }) => !seen && !save && !calm;
export const filmCard = () => `<button class="flm" data-t="film" aria-label="트레일러 영상 보기"><img src="${FILM.cover}" alt=""><i></i><b>트레일러</b></button>`;
let shut = null;
export function introFilm(root, hush) {
  let seen = null; try { seen = sessionStorage.getItem('film'); sessionStorage.setItem('film', '1'); } catch { /* 저장을 막은 브라우저 */ }
  if (introOk({ seen, save: navigator.connection?.saveData, calm: matchMedia('(prefers-reduced-motion: reduce)').matches })) playFilm(root, hush, true);
}
/** hush(true) 는 게임 소리를 멈추고 hush(false) 는 되돌린다. intro 면 저절로 튼 것이라 조작 막대 대신 소리 끄기와 건너뛰기만 둔다 */
export function playFilm(root, hush, intro = false) {
  if (shut) return; const [src, small] = filmFor({ w: innerWidth, h: innerHeight, touch: matchMedia('(pointer: coarse)').matches, side: Math.min(screen.width, screen.height), save: navigator.connection?.saveData });
  const back = document.activeElement, box = document.createElement('div'); box.id = 'film'; box.className = 'pe'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '트레일러');
  box.innerHTML = `<video ${intro ? '' : 'controls'} playsinline preload="auto" ${intro ? '' : `poster="${FILM.cover}"`}></video>${intro ? '<button class="on">소리 끄기</button>' : ''}<button class="x">${intro ? '건너뛰기' : '닫기'}</button><p class="hide">영상을 불러오지 못했습니다. 잠시 뒤 다시 눌러 주세요.</p>`; root.append(box); const v = box.querySelector('video'), on = box.querySelector('.on'); let slow = 0, held = false; // held: 브라우저가 소리를 막은 상태
  const sound = (yes) => { held = false; v.muted = !yes; if (on) { on.textContent = yes ? '소리 끄기' : '소리 켜기'; on.classList.remove('big'); } if (yes && v.paused) play(); };
  const key = (e) => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); shut(); } else if (held && !e.repeat) sound(true); };
  shut = () => { shut = null; clearTimeout(slow); removeEventListener('keydown', key, true); v.pause(); v.removeAttribute('src'); v.load(); box.remove(); hush(false); back?.focus?.(); };
  // 처음부터 소리를 켜고 튼다. 브라우저가 막으면 소리 없이 틀고, 화면 어디든 처음 누를 때 켠다. 그마저 막히면 조작 막대를 보인다
  const play = () => v.play().catch((e) => { if (!shut || e.name !== 'NotAllowedError') return; if (v.muted) { v.controls = true; return; } sound(false); held = true; on?.classList.add('big'); return play(); });
  const lighter = () => { if (!shut || v.getAttribute('src') === small) return false; const at = v.currentTime; v.src = small; v.currentTime = at; play(); return true; };
  const wait = () => { clearTimeout(slow); slow = setTimeout(() => { if (shut && !v.paused && v.readyState < 3) lighter(); }, 4000); };
  v.onwaiting = wait; v.onplaying = () => clearTimeout(slow);
  v.onerror = () => { if (!shut || !v.getAttribute('src') || lighter()) return; if (intro) shut(); else box.querySelector('p').className = ''; };
  v.onended = () => shut?.(); box.onclick = (e) => { if (e.target.closest('.x') || e.target === box) shut?.(); else if (held) sound(true); else if (e.target.closest('.on')) sound(v.muted); };
  addEventListener('keydown', key, true); hush(true); v.src = src; play(); wait(); box.querySelector('.x').focus({ preventScroll: true });
}
