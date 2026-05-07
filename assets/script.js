function filterProducts(cat, btn) {
      if (btn) {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
      }
      document.querySelectorAll('.product-card').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    }

    function filterAndScroll(cat) {
      document.querySelectorAll('.tab').forEach(t => {
        const label = t.textContent.trim().toLowerCase();
        const match = label === cat || label.includes(cat) || (cat === 'living' && label === 'living room') || (cat === 'desk' && label === 'desk');
        t.classList.toggle('active', match);
      });
      filterProducts(cat, null);
      document.getElementById('picks').scrollIntoView({ behavior: 'smooth' });
    }