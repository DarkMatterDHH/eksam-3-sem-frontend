const image = gallery.asset?.url
  ? new URL(gallery.asset.url, "${apiUrl}/").toString()
  : null;
