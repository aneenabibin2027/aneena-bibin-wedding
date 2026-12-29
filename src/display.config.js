// Toggle only this setting to hide/show ALL folder photos & the Memories chapter.
// The opening is always an animated illustration, never a gallery photo.
export const display = {
  hidePhotos: true,
  // Hide explicit marriage details throughout the invitation (Ask & Wish is the exception).
  // The live countdown always progresses through both ceremonies.
  showMarriageDetails: false,
  showPencilArt: true,
  guidedTour: true,
  showOriginalCard: false, // optional, only visible when hidePhotos is false
  heartRain: true,
  tapHeartRipples: true, // decorative waves + heart on non-interactive taps
  bookMode: true,
  // This fixed date keeps the animated love counter increasing even while no one is on the site.
  // Change once before launch if you prefer a different starting point; do not reset on redeploy.
  loveStartAt: '2026-12-29T21:07:00+05:30',
  // Optional: deploy shared-reactions/ then enter the Worker base URL; blank = local device taps.
  loveApiUrl: '',
  loveSyncInterval: 8000,
};
