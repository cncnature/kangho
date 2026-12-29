// 첫 화면의 트레일러. 누르기 전에는 표지 그림만 받는다. 컴퓨터와 태블릿은 원본, 핸드폰은 작은 파일을 튼다
export const FILM = { big: 'v/trailer.mp4', small: 'v/trailer-phone.mp4', cover: 'v/trailer.webp' };
/** 손가락으로 쓰는 작은 화면이거나 데이터 절약을 켰으면 작은 파일 */
export const filmFor = ({ touch, side, save }) => (save || (touch && side < 600) ? FILM.small : FILM.big);
export const filmCard = () => `<button class="flm" data-t="film" aria-label="트레일러 영상 보기"><img src="${FILM.cover}" alt=""><i></i><b>트레일러</b></button>`;
let shut = null;
/** hush(true) 는 게임 소리를 멈추고 hush(false) 는 되돌린다 */
export function playFilm(root, hush) {
  if (shut) return; const src = filmFor({ touch: matchMedia('(pointer: coarse)').matches, side: Math.min(screen.width, screen.height), save: navigator.connection?.saveData });
  const back = document.activeElement, box = document.createElement('div'); box.id = 'film'; box.className = 'pe'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '트레일러');
  box.innerHTML = `<video controls autoplay playsinline preload="auto" poster="${FILM.cover}"></video><button class="x">닫기</button><p class="hide">영상을 불러오지 못했습니다. 잠시 뒤 다시 눌러 주세요.</p>`; root.append(box); const v = box.querySelector('video');
  const key = (e) => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); shut(); } };
  shut = () => { shut = null; removeEventListener('keydown', key, true); v.pause(); v.removeAttribute('src'); v.load(); box.remove(); hush(false); back?.focus?.(); };
  v.onerror = () => { if (!shut || !v.getAttribute('src')) return; if (v.getAttribute('src') !== FILM.small) { v.src = FILM.small; v.play().catch(() => {}); } else box.querySelector('p').className = ''; };
  v.onended = () => shut?.(); box.onclick = (e) => { if (e.target === box || e.target.closest('.x')) shut?.(); }; addEventListener('keydown', key, true); hush(true); v.src = src; v.play().catch(() => {}); box.querySelector('.x').focus();
}
