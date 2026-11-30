// ============================================================
// Locket Filters & PhotoBooth Bridge
// Endpoints: generateFilteredImage and generateCaption
// Dùng cho: Loon / Quantumult X / Surge / Shadowrocket
// Tác giả: @duyvinh09
// Vui lòng khi chia sẽ hoặc lấy về, làm ơn để nguồn giúp mình. Mình cảm ơn
// ============================================================
var WORKER = "https://locket.dinhduyvinh.tech/generateFilteredImage";
var NATIVE_API = /^https:\/\/(?:api\.locketcamera\.com|us-central1-locket-4252a\.cloudfunctions\.net)\/(?:[^?#]*\/)?generateFilteredImage(?:\?|$)/i;
var CAPTION_WORKER = "https://locket.dinhduyvinh.tech/generateCaption";
var NATIVE_CAPTION_API = /^https:\/\/(?:api\.locketcamera\.com|us-central1-locket-4252a\.cloudfunctions\.net)\/(?:[^?#]*\/)?generateCaption(?:\?|$)/i;
// Only custom catalogue IDs use the external PhotoBooth service.
var CUSTOM_FILTER_IDS = {"ai_tai_tho":true,"ai_mu_ngu_khoc":true,"ai_jollibee":true,"ai_nak_ve_than":true,"ai_gojo_satoru":true,"ai_shopee_food":true,"ai_rose_flower":true,"ai_shrek_ogre":true,"ai_superhero_cape":true,"ai_spooky_ghost":true,"ai_pirate_hat":true,"ai_volcano_lava":true,"ai_rain_storm":true,"ai_fortnite_llama":true,"ai_watercolor_art":true,"ai_golden_hour":true,"ai_jungle_leaf":true,"ai_cute_zombie":true,"ai_fireworks":true,"ai_harry_potter":true,"ai_minecraft":true,"ai_fire_flame":true,"ai_giant_spider":true,"ai_ocean_underwater":true,"ai_ufo_alien":true,"ai_sweet_hearts":true,"pb_khung4_merry_christmas":true,"pb_khung4_christmas_palette":true,"pb_khung4_happy_birthday":true,"pb_khung4_shin1":true,"pb_khung4_shin2":true,"pb_khung4_shin3":true,"pb_khung4_smile":true,"pb_khung4_scrapbook_do":true,"pb_khung4_inspire_arena":true,"pb_khung4_my_vault":true,"pb_khung4_cham_bi":true,"pb_khung4_cham_bi_den":true,"pb_khung4_likeble":true,"pb_khung4_razzle":true,"pb_khung4_your_title":true,"pb_khung4_soulmate_film":true,"pb_khung4_mimi":true,"pb_khung4_fairy_film":true,"pb_khung4_foto_lush":true,"pb_khung4_photoism":true,"pb_khung4_twinkle_booth":true,"pb_khung4_equinox":true,"pb_khung4_i_love_you":true,"pb_khung4_film":true,"pb_khung4_dream_cream":true,"pb_khung4_scrapbook":true,"pb_khung4_so_cool":true,"pb_khung4_berry_days":true,"pb_khung4_happy_snap":true,"pb_khung4_sky_diary":true,"pb_khung4_4cut":true,"pb_khung4_holo_4cut":true,"pb_khung4_scrapbook_ripped_4cut":true,"pb_khung4_ripped_paper_4cut":true,"pb_khung4_denim_ripped_2x2":true,"cmt_phai_luon_tu_te":true,"cmt_chi_can_mot_vet_xuoc":true,"cmt_siuu":true,"cmt_binh_luan_minh_tue":true,"cmt_locket":true,"cmt_sontung":true,"cmt_xinh":true,"cmt_posst":true,"cmt_flash":true,"cmt_duanma":true,"cmt_dichup":true,"cmt_chuano":true,"cmt_anhdim":true,"pb_khung2_Polaroid_vintage":true,"pb_khung2_merry_christmas":true,"pb_khung2_soulmate":true,"pb_khung2_monkey":true,"pb_khung2_love_postcard":true,"pb_khung2_camera_pic":true,"pb_khung2_anhdep":true,"pb_khung2_anhco":true,"pb_khung2_di_choi_thoi":true,"pb_khung2_len_do":true,"pb_khung2_tin_nong":true,"pb_khung2_thang_ngay_ben_nhau":true,"pb_khung2_may_anh":true,"pb_khung2_ki_niem":true,"pb_khung2_khi_tinh_iu_den":true,"pb_khung2_khi_e_vang":true,"pb_khung2_dieu_em_uoc_ao":true,"pb_khung2_thelove":true,"pb_khung2_outfit":true,"pb_khung2_thu_tinh":true,"pb_khung3_christmas1":true,"pb_khung3_christmas2":true,"pb_khung3_christmas3":true,"pb_khung3_we_are_friend":true,"pb_khung3_taste_of_love":true,"pb_khung3_google":true,"pb_khung3_photo_iphone":true,"pb_khung3_polaroid2":true,"pb_khung3_fruit":true,"pb_khung3_da_bao":true,"pb_khung3_mothaiba":true,"pb_khung3_ngay_mai_tuoi_sang":true,"pb_khung3_memory":true,"pb_khung3_Vinyl":true,"pb_khung3_Polaroid":true,"pb_khung3_photodump":true,"pb_khung3_hoi_ban_than":true,"pb_khung3_hen_nha":true,"pb_khung3_love_so_much":true,"pb_khung1_color":true,"pb_khung1_meow":true,"pb_khung1_sao_nen_trang":true,"pb_khung1_nen_mua":true,"pb_khung1_meme_meo":true,"pb_khung1_faker":true,"pb_khung1_mona_lisa":true,"pb_khung1_locket_camera":true,"pb_khung1_spotifyPC":true,"pb_khung1_spotify_hong":true,"pb_khung1_camfuji":true,"pb_khung1_messi":true,"pb_khung1_ronaldo_cup":true,"pb_khung1_menu_ios":true,"pb_khung2_cuoi_vespa":true,"pb_khung1_the_hinh":true,"pb_khung1_iphone":true,"pb_khung1_tivi":true,"pb_khung1_the_gioi_cua_2_ta":true,"pb_khung1_selflove":true,"pb_khung1_ptb":true,"pb_khung1_oi_tinh_yeu":true,"pb_khung1_card":true,"pb_khung1_love_e_nhiu":true,"pb_khung1_ki_niem_tuoi_dep":true,"pb_khung1_ins":true,"pb_khung1_hoi_chieu_troi_mua":true,"pb_khung1_dia":true,"pb_khung1_chuong_cuoi":true,"pb_khung1_maytinh":true,"pb_khung1_mat_tin_hieu":true,"pb_khung1_Camera_iPhone":true,"pb_khung1_khong_buong":true,"trend_gay_meter":true,"weekday_depth":true,"pb_khung1_chua_som":true,"trend_bang_tin_khan":true,"trend_ve_giu_xe":true,"trend_vo_hoc_sinh":true,"trend_giao_vien_cham_bai":true,"trend_nhiem_vu_hom_nay_la":true,"trend_hoa_don_di_choi":true,"trend_binh_luan_duoc_ghim":true,"trend_camera_an_ninh":true,"trend_thong_bao_ngan_hang":true,"trend_chat_nhom_leak":true,"pb_khung1_photobooth_cute":true,"pb_khung1_frame_classic_pb":true,"pb_khung1_hello_kitty_pastel_ngot_ngao":true,"pb_khung1_hello_kitty_hong_pastel":true,"pb_khung1_pastel_vien_ren":true,"pb_khung1_hoa_pastel_vien_xanh_xinh":true,"pb_khung1_spiderred":true,"pb_khung1_khong_gian_xanh_pastel":true,"pb_khung1_ngoi_sao_hong_pastel":true,"pb_khung1_pastel_so_hai_cau":true,"pb_khung1_shin_chan":true,"pb_khung1_anh_hellokitty_v_sao":true,"pb_khung1_xanh_tay_sao_vang":true,"pb_khung1_sinh_nhat_hello_kitty":true,"pb_khung1_y2k_silver_holo":true,"pb_khung1_denim_ripped":true,"pb_khung1_film_nostalgia":true,"pb_khung1_locket":true,"pb_khung1_thu_tinh":true,"pb_khung1_cute":true,"pb_khung1_anh_tho":true,"pb_khung1_matmoc":true,"pb_khung1_luffy":true,"pb_khung1_khong_can_ai_duyet":true,"pb_khung1_ban_la_gi_ma_toi_phai_ban_tam":true,"pb_khung1_ong_troi_that_bat_cong":true,"pb_khung1_yeu_giau_chu_co_phai_yeu_dau_dau_ma_doi_ghen":true,"pb_khung1_me_con_dien":true,"pb_khung1_thieu_vang_ngot_ngao_cua_em":true,"pb_khung1_loi_cua_tao_a":true,"pb_khung1_tao_song_sao":true,"pb_khung1_tuyet_vong":true,"pb_khung1_dech_quan_tam":true,"pb_khung1_met5_ma_cai_toi5m1":true,"pb_khung1_99_phan_tram_co_the_la_ngai":true,"pb_khung1_noi_ko_buon_la_noi_doi":true,"pb_khung1_mo_long_lan_nao_la_du_ma_lan_do":true,"pb_khung1_uoc_gi_buon_cung_ra_tien":true,"pb_khung1_han_toan":true,"pb_khung1_khong_tin_dan_ong":true,"pb_khung1_kho_do_danh":true,"pb_khung1_xinh_gai_tinh_quai":true,"pb_khung1_song_basic":true,"pb_khung1_hoang_tu_am_o":true,"photo_effect_co_dien":true,"photo_effect_dem_xanh":true,"photo_effect_film":true,"photo_effect_matte":true,"photo_effect_nhat":true,"photo_effect_pastel":true,"photo_effect_teal_va_cam":true,"photo_effect_trang_den":true,"photo_effect_tuong_phan":true,"photo_effect_am_ap":true,"photo_effect_mat_lanh":true,"photo_effect_am_mat_ong":true,"photo_effect_blue_hour":true,"photo_effect_film_nau":true,"photo_effect_hong_milk":true,"photo_effect_lo_sang_film":true,"photo_effect_matcha":true,"photo_effect_tim_y2k":true,"photo_effect_xanh_film":true,"pb_khung4_dem_day_sao":true,"pb_khung4_vit_da_ngoai":true,"pb_khung4_bo_xanh":true,"pb_khung4_snoopy":true,"pb_khung4_hoi_ban_hoat_hinh":true,"pb_khung4_khung_long_pastel":true,"pb_khung4_bt21_tim":true,"pb_khung4_gau_cookie":true,"pb_khung4_capybara_tra_sua":true,"pb_khung4_pudding_vang":true,"pb_khung4_meo_tiem_banh":true,"pb_khung4_cinnamoroll_may_xanh":true,"pb_khung4_minions":true,"pb_khung4_tiem_banh_mat_ong":true,"pb_khung4_totoro_rung_xanh":true,"pb_khung4_kuromi_no_tim":true,"pb_khung4_cho_vang_cau_vong":true,"pb_khung4_conan_trinh_tham":true,"pb_khung4_tho_dau_tay":true,"pb_khung4_cinnamoroll_thien_than":true,"pb_khung4_bt21_do":true,"pb_khung4_capybara_ca_phe":true,"pb_khung4_my_melody_hong":true,"pb_khung4_loopy_tra_sua":true,"pb_khung4_koala_may_xanh":true,"pb_khung4_totoro":true,"pb_khung4_kuromi_tim":true,"pb_khung4_gau_ngu_trang_sao":true,"pb_khung4_bt21_party":true,"pb_khung4_scrapbook_xanh":true,"pb_khung2_cinnamoroll":true,"pb_khung4_vit_vuon_hoa":true,"pb_khung4_bts":true,"pb_khung4_conan":true,"pb_khung4_cortis":true,"pb_khung4_doraemon":true,"pb_khung4_dragon_ball":true,"pb_khung4_one_piece":true,"pb_khung4_thuy_thu_mat_trang":true,"pb_khung4_shin_cau_vong":true};
var isCaptionRequest = false;
var finished = false;

function done(value) {
  if (finished) return;
  finished = true;
  $done(value);
}
function respondError(code, message) {
  done({ response: {
    status: code,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
    body: JSON.stringify({ error: { status: isCaptionRequest ? "CAPTION_BACKEND_ERROR" : "FILTER_BACKEND_ERROR", message: message } })
  }});
}
function getHeader(source, name) {
  for (var key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key) && key.toLowerCase() === name.toLowerCase()) return source[key];
  }
  return "";
}

(function run() {
  isCaptionRequest = NATIVE_CAPTION_API.test($request.url || "");
  if (isCaptionRequest || !NATIVE_API.test($request.url || "")) return done({});
  if (($request.method || "POST").toUpperCase() !== "POST") return done({});

  var original;
  try {
    original = JSON.parse($request.body || "{}");
    if (!original || !original.data || typeof original.data !== "object") return done({});
    var filterId = original.data.filter_id || original.data.filterId || "";
    if (!CUSTOM_FILTER_IDS[filterId]) return done({});
    if (!isCaptionRequest && (typeof original.data.image_url !== "string" || !original.data.image_url)) throw Error("IMAGE_URL_MISSING");
    if (isCaptionRequest && typeof (original.data.image_base64 || original.data.imageBase64) !== "string") throw Error("CAPTION_IMAGE_MISSING");
  } catch (e) {
    return done({});
  }

  // Fake request: preserve native image_url (real Firebase input URL),
  // prompt, filter_id, filter_type, and analytics from Locket_Unlocked flow.
  // Timestamp at capture request arrival, before network and processing delays.
  if (!isCaptionRequest && !original.data.captured_at) original.data.captured_at = new Date().toISOString();
  var forwardedBody = JSON.stringify(original);
  var nativeHeaders = $request.headers || {};
  var workerHeaders = { "Content-Type": "application/json", "Accept": "application/json" };

  // Forward native credentials only to this Worker's configured HTTPS endpoint.
  // Completed results upload to Locket Firebase; pending previews stay on R2.
  var FORWARD_FIREBASE_AUTH = true;
  if (FORWARD_FIREBASE_AUTH) {
    var auth = getHeader(nativeHeaders, "authorization");
    var appCheck = getHeader(nativeHeaders, "x-firebase-appcheck");
    if (auth) workerHeaders.Authorization = auth;
    if (appCheck) workerHeaders["X-Firebase-AppCheck"] = appCheck;
  }

  if (typeof $httpClient === "undefined" || typeof $httpClient.post !== "function") {
    return respondError(503, "HTTPCLIENT_UNAVAILABLE");
  }
  $httpClient.post({
    url: isCaptionRequest ? CAPTION_WORKER : WORKER,
    headers: workerHeaders,
    body: forwardedBody,
    timeout: isCaptionRequest ? 25 : 95
  }, function (error, response, responseBody) {
    if (error || !response) return respondError(502, "WORKER_CONNECTION_FAILED");
    var status = Number(response.status || response.statusCode || 0);
    var result;
    try { result = JSON.parse(String(responseBody || "")); }
    catch (e) { return respondError(502, "WORKER_INVALID_JSON"); }

    if (status === 202 || result.status === "waiting") {
      return respondError(409, "PHOTOBOOTH_WAITING_FOR_SHOTS");
    }
    // A pending capture with a valid JPG output_url is a normal preview.
    // Return it through the same native response shape as the completed image.
    if (status !== 200) {
      return respondError(status >= 400 && status < 600 ? status : 502,
        String(result.error && result.error.message || "WORKER_HTTP_" + status));
    }

    if (isCaptionRequest) {
      if (!result.result || typeof result.result.caption !== "string") return respondError(502, "WORKER_CAPTION_MISSING");
      return done({ response: {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
        body: JSON.stringify(result)
      }});
    }

    var imageUrl = result.result && result.result.data && result.result.data.output_url;
    if (typeof imageUrl !== "string") return respondError(502, "WORKER_OUTPUT_URL_MISSING");
    try {
      var parsed = new URL(imageUrl);
      if (parsed.protocol !== "https:") throw Error("NOT_HTTPS");
      var allowedWorker = parsed.hostname === "locket.dinhduyvinh.tech" && /^\/locket-filters\/[0-9a-f-]{36}\.jpg$/.test(parsed.pathname);
      var allowedFirebase = parsed.hostname === "firebasestorage.googleapis.com" && parsed.pathname.indexOf("/v0/b/locket-filters/o/") === 0;
      if (!allowedWorker && !allowedFirebase) throw Error("OUTPUT_HOST_DENIED");
    } catch (e) { return respondError(502, "WORKER_OUTPUT_URL_INVALID"); }

    // Fake response: app receives only the expected response schema.
    // The URL is the exact real URL from the Worker, with no string substitution.
    done({ response: {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
      body: JSON.stringify({ result: { data: { output_url: imageUrl } } })
    }});
  });
})();
