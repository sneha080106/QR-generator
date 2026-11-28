function generateQR() {
      const url = document.getElementById('urlInput').value.trim();
      if (!url) return alert('Please enter a URL');

      const endpoint = `/generate?url=${encodeURIComponent(url)}`;
      
      const qrImage = document.getElementById('qrImage');
      const downloadLink = document.getElementById('downloadLink');
      
      qrImage.src = endpoint;
      downloadLink.href = endpoint;
      
      document.getElementById('qr-container').style.display = 'block';
    }
