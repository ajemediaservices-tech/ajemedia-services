// Worker kecil di depan file statis:
// semua akses ke www. atau http:// dialihkan permanen (301) ke https://ajemediaservices.com,
// supaya Google hanya melihat satu versi website (tidak ada konten kembar).
const CANONICAL_HOST = 'ajemediaservices.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isOurDomain = url.hostname === CANONICAL_HOST || url.hostname === `www.${CANONICAL_HOST}`;
    if (isOurDomain && (url.hostname !== CANONICAL_HOST || url.protocol === 'http:')) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }
    // Alamat workers.dev dan preview tetap jalan apa adanya untuk testing
    return env.ASSETS.fetch(request);
  },
};
