export default async function handler(req, res) {
  // Hanya izinkan metode POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metode tidak diizinkan. Gunakan POST.' });
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    return res.status(500).json({ error: 'DISCORD_WEBHOOK_URL belum diatur di server.' });
  }

  // Ambil data dari body request (dengan nilai default jika kosong)
  const {
    title = 'Notifikasi Otomatis',
    description = 'Pesan baru dikirim melalui API Webhook.',
    color = 5814783 // Warna biru blurple Discord (dalam format desimal)
  } = req.body || {};

  // Susun payload Discord Embed
  const payload = {
    embeds: [
      {
        title: title,
        description: description,
        color: Number(color),
        timestamp: new Date().toISOString(),
        footer: {
          text: 'Discord Webhook API'
        }
      }
    ]
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(response.status).json({
        error: 'Gagal mengirim ke Discord',
        details: errorText
      });
    }

    return res.status(200).json({ success: true, message: 'Pesan berhasil dikirim ke Discord!' });
  } catch (error) {
    return res.status(500).json({ error: 'Terjadi kesalahan internal server', details: error.message });
  }
}