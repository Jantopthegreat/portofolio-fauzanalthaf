# Menambahkan Foto Asli ke Projects

Komponen katalog dan detail sekarang mendukung foto asli. Foto tidak perlu di-import satu per satu; gunakan path dari folder `public` di `projectData.ts`.

## 1. Simpan gambar

Contoh struktur:

```text
public/
└── images/
    └── projects/
        ├── haloina/
        │   ├── cover.webp
        │   ├── screen-01.webp
        │   ├── screen-02.webp
        │   └── screen-03.webp
        ├── myunires/
        │   ├── cover.webp
        │   ├── screen-01.webp
        │   └── screen-02.webp
        ├── bali-cakrawala-geos/
        │   └── cover.webp
        └── judijadirugi/
            └── cover.webp
```

## 2. Isi path gambar di `projectData.ts`

Contoh untuk HaloIna:

```ts
{
  slug: "haloina",
  name: "HaloIna",
  category: "Post-partum Depression Detection System",
  coverImage: "/images/projects/haloina/cover.webp",
  gallery: [
    {
      title: "Product Overview",
      src: "/images/projects/haloina/screen-01.webp",
      alt: "HaloIna landing page",
    },
    {
      title: "Screening Experience",
      src: "/images/projects/haloina/screen-02.webp",
      alt: "HaloIna screening form",
    },
    {
      title: "Nearby Health Centers",
      src: "/images/projects/haloina/screen-03.webp",
      alt: "Nearby health centers map",
    },
  ],
}
```

- `coverImage` dipakai di kartu katalog.
- `gallery[].src` dipakai di carousel detail project.
- `gallery[].title` adalah label/identitas slide dan `alt` adalah deskripsi aksesibilitas.
- Jika `coverImage` atau `src` belum diisi, komponen mempertahankan placeholder desain sehingga tidak muncul gambar rusak.
- Untuk mengganti gambar cukup ubah path di `projectData.ts`; layout katalog/detail tidak perlu diedit.
