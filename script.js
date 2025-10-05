const tabs = document.querySelectorAll('.tab');
  const img = document.getElementById('product-img');
  const priceTag = document.getElementById('price-tag');

  // Product data with tag positions
  const products = {
    dress: {
      img: "images/1f9333d74438e60a62e7b40fc26fa756.jpg",
      label: "DRESS / $180",
      pos: { top: "20px", left: "20px", right: "auto", bottom: "auto" }
    },
    shirt: {
      img: "images/2ff31f1b7388f0bd1c593de1a890f423.jpg",
      label: "SHIRT / $120",
      pos: { bottom: "25px", left: "25px", right: "auto", top: "auto" }
    },
    trench: {
      img:"images/4c981a5221f3d1becb3daad1f45fad6e.jpg" ,
      label: "TRENCH COAT / $210",
      pos: { bottom: "25px", right: "25px", left: "auto", top: "auto" }
    },
    jacket: {
      img: "images/63f0a782489dff5fbb8edcea9f868d5f.jpg",
      label: "JACKET / $240",
      pos: { top: "20px", right: "25px", left: "auto", bottom: "auto" }
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const type = tab.dataset.type;
      const { img: newImg, label, pos } = products[type];

      // Animate image fade
      gsap.to(img, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          img.src = newImg;
          gsap.to(img, { opacity: 1, duration: 0.4 });
        }
      });

      // Update label
      priceTag.innerHTML = label;

      // Update position dynamically
      priceTag.style.top = pos.top;
      priceTag.style.bottom = pos.bottom;
      priceTag.style.left = pos.left;
      priceTag.style.right = pos.right;

      // Animate price tag popout
      gsap.fromTo(priceTag,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }
      );
    });
  });

  // Initial animation
  gsap.to(priceTag, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)", delay: 0.3 });

