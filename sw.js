// PROGRAMME — عامل الخدمة: يحفظ التطبيق ليعمل بلا إنترنت.
// عند تعديل index.html غيّر رقم VERSION ليصل التحديث للهاتف.
const VERSION = "programme-30.4.0";
const FILES = ['3d/viewer.js', './icons/me.jpg',"./", "index.html", "manifest.webmanifest", "icons/me-192.png", "icons/me-512.png", "icons/me-maskable-512.png", "icons/me-touch.png", "ex/Ab_Roller-0.jpg", "ex/Ab_Roller-1.jpg", "ex/Barbell_Glute_Bridge-0.jpg", "ex/Barbell_Glute_Bridge-1.jpg", "ex/Barbell_Hip_Thrust-0.jpg", "ex/Barbell_Hip_Thrust-1.jpg", "ex/Barbell_Incline_Bench_Press_-_Medium_Grip-0.jpg", "ex/Barbell_Incline_Bench_Press_-_Medium_Grip-1.jpg", "ex/Barbell_Seated_Calf_Raise-0.jpg", "ex/Barbell_Seated_Calf_Raise-1.jpg", "ex/Barbell_Shrug-0.jpg", "ex/Barbell_Shrug-1.jpg", "ex/Box_Squat-0.jpg", "ex/Box_Squat-1.jpg", "ex/Butterfly-0.jpg", "ex/Butterfly-1.jpg", "ex/Cable_Crossover-0.jpg", "ex/Cable_Crossover-1.jpg", "ex/Cable_Hammer_Curls_-_Rope_Attachment-0.jpg", "ex/Cable_Hammer_Curls_-_Rope_Attachment-1.jpg", "ex/Cable_Hip_Adduction-0.jpg", "ex/Cable_Hip_Adduction-1.jpg", "ex/Cable_Rope_Overhead_Triceps_Extension-0.jpg", "ex/Cable_Rope_Overhead_Triceps_Extension-1.jpg", "ex/Calf_Press-0.jpg", "ex/Calf_Press-1.jpg", "ex/Decline_Dumbbell_Bench_Press-0.jpg", "ex/Decline_Dumbbell_Bench_Press-1.jpg", "ex/Dumbbell_Alternate_Bicep_Curl-0.jpg", "ex/Dumbbell_Alternate_Bicep_Curl-1.jpg", "ex/Dumbbell_Bench_Press-0.jpg", "ex/Dumbbell_Bench_Press-1.jpg", "ex/Dumbbell_Seated_One-Leg_Calf_Raise-0.jpg", "ex/Dumbbell_Seated_One-Leg_Calf_Raise-1.jpg", "ex/Dumbbell_Shoulder_Press-0.jpg", "ex/Dumbbell_Shoulder_Press-1.jpg", "ex/Dumbbell_Shrug-0.jpg", "ex/Dumbbell_Shrug-1.jpg", "ex/Dumbbell_Squat_To_A_Bench-0.jpg", "ex/Dumbbell_Squat_To_A_Bench-1.jpg", "ex/External_Rotation_with_Band-0.jpg", "ex/External_Rotation_with_Band-1.jpg", "ex/External_Rotation_with_Cable-0.jpg", "ex/External_Rotation_with_Cable-1.jpg", "ex/Face_Pull-0.jpg", "ex/Face_Pull-1.jpg", "ex/Farmers_Walk-0.jpg", "ex/Farmers_Walk-1.jpg", "ex/Flat_Bench_Lying_Leg_Raise-0.jpg", "ex/Flat_Bench_Lying_Leg_Raise-1.jpg", "ex/Goblet_Squat-0.jpg", "ex/Goblet_Squat-1.jpg", "ex/Hack_Squat-0.jpg", "ex/Hack_Squat-1.jpg", "ex/Hammer_Curls-0.jpg", "ex/Hammer_Curls-1.jpg", "ex/Incline_Dumbbell_Flyes-0.jpg", "ex/Incline_Dumbbell_Flyes-1.jpg", "ex/Leg_Press-0.jpg", "ex/Leg_Press-1.jpg", "ex/Leverage_Iso_Row-0.jpg", "ex/Leverage_Iso_Row-1.jpg", "ex/Lying_Leg_Curls-0.jpg", "ex/Lying_Leg_Curls-1.jpg", "ex/Lying_T-Bar_Row-0.jpg", "ex/Lying_T-Bar_Row-1.jpg", "ex/Machine_Bench_Press-0.jpg", "ex/Machine_Bench_Press-1.jpg", "ex/Machine_Bicep_Curl-0.jpg", "ex/Machine_Bicep_Curl-1.jpg", "ex/Machine_Shoulder_Military_Press-0.jpg", "ex/Machine_Shoulder_Military_Press-1.jpg", "ex/Machine_Triceps_Extension-0.jpg", "ex/Machine_Triceps_Extension-1.jpg", "ex/One_Arm_Lat_Pulldown-0.jpg", "ex/One_Arm_Lat_Pulldown-1.jpg", "ex/Pallof_Press-0.jpg", "ex/Pallof_Press-1.jpg", "ex/Plank-0.jpg", "ex/Plank-1.jpg", "ex/Pullups-0.jpg", "ex/Pullups-1.jpg", "ex/Reverse_Crunch-0.jpg", "ex/Reverse_Crunch-1.jpg", "ex/Reverse_Flyes-0.jpg", "ex/Reverse_Flyes-1.jpg", "ex/Reverse_Machine_Flyes-0.jpg", "ex/Reverse_Machine_Flyes-1.jpg", "ex/Romanian_Deadlift-0.jpg", "ex/Romanian_Deadlift-1.jpg", "ex/Seated_Bent-Over_Rear_Delt_Raise-0.jpg", "ex/Seated_Bent-Over_Rear_Delt_Raise-1.jpg", "ex/Seated_Cable_Rows-0.jpg", "ex/Seated_Cable_Rows-1.jpg", "ex/Seated_Leg_Curl-0.jpg", "ex/Seated_Leg_Curl-1.jpg", "ex/Side_Bridge-0.jpg", "ex/Side_Bridge-1.jpg", "ex/Side_Lateral_Raise-0.jpg", "ex/Side_Lateral_Raise-1.jpg", "ex/Side_Leg_Raises-0.jpg", "ex/Side_Leg_Raises-1.jpg", "ex/Smith_Machine_Bench_Press-0.jpg", "ex/Smith_Machine_Bench_Press-1.jpg", "ex/Smith_Machine_Calf_Raise-0.jpg", "ex/Smith_Machine_Calf_Raise-1.jpg", "ex/Smith_Machine_Incline_Bench_Press-0.jpg", "ex/Smith_Machine_Incline_Bench_Press-1.jpg", "ex/Smith_Machine_Squat-0.jpg", "ex/Smith_Machine_Squat-1.jpg", "ex/Standing_Low-Pulley_Deltoid_Raise-0.jpg", "ex/Standing_Low-Pulley_Deltoid_Raise-1.jpg", "ex/Stiff-Legged_Dumbbell_Deadlift-0.jpg", "ex/Stiff-Legged_Dumbbell_Deadlift-1.jpg", "ex/Thigh_Abductor-0.jpg", "ex/Thigh_Abductor-1.jpg", "ex/Thigh_Adductor-0.jpg", "ex/Thigh_Adductor-1.jpg", "ex/Triceps_Pushdown_-_Rope_Attachment-0.jpg", "ex/Triceps_Pushdown_-_Rope_Attachment-1.jpg", "ex/V-Bar_Pulldown-0.jpg", "ex/V-Bar_Pulldown-1.jpg", "ex/Wide-Grip_Lat_Pulldown-0.jpg", "ex/Wide-Grip_Lat_Pulldown-1.jpg", "ex/gym-abductor.jpg", "ex/gym-incline-fly.jpg", "ex/gym-leg-curl.jpg", "ex/gym-power-squat.jpg", "ex/gym-prone-curl.jpg", "ex/gym-rear-delt.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== "x3-data" && !k.startsWith("khotwa-")).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// الصفحة: الشبكة أولاً (لتصل التحديثات) ثم النسخة المحفوظة عند انقطاع الإنترنت.
// باقي الملفات: المحفوظ أولاً.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (new URL(req.url).pathname.includes("/khotwa/")) return; // تطبيق مستقل له عامله الخاص
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put("index.html", copy));
        return res;
      }).catch(() => caches.match("index.html"))
    );
    return;
  }
  // ملفات 3D: تُحفظ عند أول فتح لتعمل بلا إنترنت
  if (new URL(req.url).pathname.includes("/3d/data/")) {
    e.respondWith(caches.open("x3-data").then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
