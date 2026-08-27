 <script>

    const images = [

      { src: 'PHOTOS/findeco.JPG', text: 'Beautiful scenery' },

      { src: 'PHOTOS/LUSAKA MALL.JPEG', text: 'A peaceful destination' },

      { src: 'PHOTOS/LUSAKA STREETS.JPEG', text: 'Explore the outdoors' }

    ];



    let currentIndex = 0;

    const slideImage = document.getElementById('slideImage');

    const caption = document.getElementById('caption');

    const dots = document.querySelectorAll('.dot');



    function showSlide(index) {

      currentIndex = (index + images.length) % images.length;

      slideImage.src = images[currentIndex].src;

      caption.textContent = images[currentIndex].text;

      dots.forEach(function(dot, dotIndex) { dot.classList.toggle('active', dotIndex === currentIndex); });

    }



    document.getElementById('next').addEventListener('click', function() { showSlide(currentIndex + 1); });

    document.getElementById('previous').addEventListener('click', function() { showSlide(currentIndex - 1); });

    dots.forEach(function(dot) { dot.addEventListener('click', function() { showSlide(Number(dot.dataset.slide)); }); });

    setInterval(function() { showSlide(currentIndex + 1); }, 5000);

  </script>