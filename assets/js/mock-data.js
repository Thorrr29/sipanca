// Mock data untuk demo (dapat diganti dari backend di masa depan)
const MODULES = [
  {id:1, title:'Sejarah Pancasila', desc:'Asal-usul, perumusan, dan pengesahan Pancasila.', level:'Dasar'},
  {id:2, title:'Nilai Ketuhanan', desc:'Implementasi sila pertama dalam kehidupan sehari-hari.', level:'Menengah'},
  {id:3, title:'Nilai Kemanusiaan', desc:'Hak asasi manusia, toleransi, dan empati.', level:'Dasar'},
  {id:4, title:'Persatuan Indonesia', desc:'Bhinneka Tunggal Ika dan nasionalisme.', level:'Menengah'},
  {id:5, title:'Kerakyatan', desc:'Musyawarah, gotong royong, dan demokrasi Pancasila.', level:'Lanjut'},
  {id:6, title:'Keadilan Sosial', desc:'Pemerataan dan kepedulian sosial.', level:'Lanjut'}
];

const DEFAULT_CHALLENGES = [
  {id:'c1', text:'Mengajak teman ikut kerja bakti', points:20},
  {id:'c2', text:'Membaca 1 artikel edukasi Pancasila', points:10},
  {id:'c3', text:'Berbagi makanan ke tetangga yang membutuhkan', points:25},
  {id:'c4', text:'Ikut berdiskusi santun di forum', points:15},
  {id:'c5', text:'Kurangi ujaran kebencian: laporkan 1 konten negatif', points:10}
];

const DEFAULT_USERS = [
  {name:'Fathur', points:120},
  {name:'Alya', points:95},
  {name:'Rizky', points:80},
  {name:'Sinta', points:70}
];