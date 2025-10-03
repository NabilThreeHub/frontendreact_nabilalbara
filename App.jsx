// src/App.jsx

// Impor komponen CardSiswa dari folder components
import CardSiswa from './components/CardSiswa.jsx';

function App() {
  // Buat array daftar siswa di sini
  const daftarSiswa = [
    { nama: "Andi", jurusan: "RPL", angkatan: 2023 },
    { nama: "Budi", jurusan: "TKJ", angkatan: 2022 },
    { nama: "Siti", jurusan: "DKV", angkatan: 2024 }
  ];

  return (
    <div className="app-container"> {/* Tambahkan div baru di luar judul */}
      <h1>Daftar Siswa</h1> {/* Pindahkan judul ke sini */}
      
      <div className="container-siswa">
        {/* Menggunakan .map() untuk menampilkan data */}
        {daftarSiswa.map((siswa, index) => (
          <CardSiswa
            key={index}
            nama={siswa.nama}
            jurusan={siswa.jurusan}
            angkatan={siswa.angkatan}
          />
        ))}
      </div>
    </div>
  );
}

export default App;