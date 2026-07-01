const tabs = document.querySelectorAll('.tab-btn');
const cards = document.querySelectorAll('.menu-card');
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.getElementById('year');
const langButtons = document.querySelectorAll('.lang-btn');

const translations = {
  ar: {
    brandName: 'صفرون',
    brandType: 'مطعم',
    navMenu: 'القائمة',
    navAbout: 'عن المطعم',
    navMap: 'الموقع',
    navContact: 'اتصل بنا',
    navReserve: 'حجز طاولة',
    heroEyebrow: 'تجربة طهي مميزة',
    heroTitle: 'أطباق تجمع بين الذوق الفاخر والدفء العربي',
    heroLead: 'استمتع بمذاق مميز من أشهر الوصفات، يقدمها لك مطعم Saffron Bloom في أجواء عصرية تخطف الأنظار.',
    heroBtnMenu: 'اطلع على القائمة',
    heroBtnMap: 'موقع المطعم',
    statRating: 'تقييم الزوار',
    statDishes: 'نوع من الأطباق',
    statService: 'خدمة الطلبات',
    offerLabel: 'عرض اليوم',
    offerTitle: 'برياني لحم + سلطة خضراء',
    offerPrice: '75 ريال',
    aboutEyebrow: 'عن المطعم',
    aboutTitle: 'رائحة المطبخ العربي في قلب المدينة',
    aboutText: 'نحن نبحث عن خلق لحظات لا تُنسى من خلال مزيج من المكونات الطازجة، الإعدادات الدقيقة، والخدمة الراقية. كل طبق في مطعمنا يروي قصة من الجودة والاهتمام بالتفاصيل.',
    aboutItem1: 'مكونات طازجة يوميًا',
    aboutItem2: 'أجواء عصرية ومريحة',
    aboutItem3: 'خدمة سريعة واحترافية',
    menuEyebrow: 'القائمة',
    menuTitle: 'اكتشف تشكيلتنا المميزة',
    menuAll: 'الكل',
    menuAppetizers: 'المقبلات',
    menuMain: 'الأطباق الرئيسية',
    menuDesserts: 'الحلويات',
    menuDrinks: 'المشروبات',
    mapEyebrow: 'موقعنا',
    mapTitle: 'نحن في قلب المدينة',
    mapText: 'يوجد المطعم في شارع الملك فهد، بالقرب من مركز التسوق الرئيسي، ويمكنكم الوصول إليه بسهولة عبر السيارات أو النقل العام.',
    mapAddressLabel: 'العنوان',
    mapAddress: 'شارع الملك فهد، حي الرياض، السعودية',
    mapLink: 'فتح على خرائط Google',
    contactEyebrow: 'تواصل معنا',
    contactTitle: 'نحن هنا لخدمتك',
    contactPhoneLabel: 'الهاتف:',
    contactEmailLabel: 'البريد:',
    contactClosedDayLabel: 'ملاحظة:',
    contactClosedDay: 'الجمعة إجازة',
    contactFormTitle: 'أرسل لنا رسالة',
    contactNamePlaceholder: 'الاسم',
    contactEmailPlaceholder: 'البريد الإلكتروني',
    contactSubjectPlaceholder: 'الموضوع',
    contactMessagePlaceholder: 'اكتب استفسارك هنا...',
    contactSubmit: 'إرسال',
    footerRights: 'جميع الحقوق محفوظة.',
    footerHome: 'الصفحة الرئيسية',
    footerMenu: 'القائمة'
  },
  en: {
    brandName: 'Saffron',
    brandType: 'Restaurant',
    navMenu: 'Menu',
    navAbout: 'About Us',
    navMap: 'Location',
    navContact: 'Contact',
    navReserve: 'Reserve a Table',
    heroEyebrow: 'A Distinctive Dining Experience',
    heroTitle: 'Dishes that blend luxury taste with Arabian warmth',
    heroLead: 'Enjoy exceptional flavors from the finest recipes at Saffron Bloom in a modern atmosphere that leaves a lasting impression.',
    heroBtnMenu: 'View Menu',
    heroBtnMap: 'Our Location',
    statRating: 'Guest Rating',
    statDishes: 'Dish Varieties',
    statService: 'Order Service',
    offerLabel: 'Today\'s Offer',
    offerTitle: 'Chicken Biryani + Green Salad',
    offerPrice: '75 SAR',
    aboutEyebrow: 'About Us',
    aboutTitle: 'The scent of Arabic cuisine in the heart of the city',
    aboutText: 'We create unforgettable moments through fresh ingredients, precise preparation, and refined service. Every dish tells a story of quality and attention to detail.',
    aboutItem1: 'Fresh ingredients daily',
    aboutItem2: 'Modern and comfortable atmosphere',
    aboutItem3: 'Fast and professional service',
    menuEyebrow: 'Menu',
    menuTitle: 'Explore Our Signature Selection',
    menuAll: 'All',
    menuAppetizers: 'Appetizers',
    menuMain: 'Main Courses',
    menuDesserts: 'Desserts',
    menuDrinks: 'Drinks',
    mapEyebrow: 'Our Location',
    mapTitle: 'We are in the heart of the city',
    mapText: 'The restaurant is located on King Fahd Street, near the main shopping center, and is easy to reach by car or public transport.',
    mapAddressLabel: 'Address',
    mapAddress: 'King Fahd Street, Riyadh, Saudi Arabia',
    mapLink: 'Open in Google Maps',
    contactEyebrow: 'Contact Us',
    contactTitle: 'We are here for you',
    contactPhoneLabel: 'Phone:',
    contactEmailLabel: 'Email:',
    contactClosedDayLabel: 'Note:',
    contactClosedDay: 'Friday is closed',
    contactFormTitle: 'Send us a message',
    contactNamePlaceholder: 'Name',
    contactEmailPlaceholder: 'Email',
    contactSubjectPlaceholder: 'Subject',
    contactMessagePlaceholder: 'Write your inquiry here...',
    contactSubmit: 'Send',
    footerRights: 'All rights reserved.',
    footerHome: 'Home',
    footerMenu: 'Menu'
  },
};

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const current = translations[lang] || translations.ar;
  document.title = lang === 'ar' ? 'مطعم صفرون' : 'Saffron Restaurant';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (current[key]) {
      element.textContent = current[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (current[key]) {
      element.setAttribute('placeholder', current[key]);
    }
  });

  langButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === lang);
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}

tabs.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    tabs.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? 'block' : 'none';
    });
  });
});

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

langButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.lang);
  });
});

setLanguage('ar');

// Order System
class OrderSystem {
  constructor() {
    this.orders = {};
    this.cartBtn = document.getElementById('cartBtn');
    this.cartModal = document.getElementById('cartModal');
    this.closeCartBtn = document.getElementById('closeCart');
    this.cartCountEl = document.getElementById('cartCount');
    this.cartItemsEl = document.getElementById('cartItems');
    this.cartFooterEl = document.getElementById('cartFooter');
    this.cartTotalEl = document.getElementById('cartTotal');
    this.orderButtons = document.querySelectorAll('.add-order-btn');
    
    this.init();
  }
  
  init() {
    // Cart button listeners
    this.cartBtn.addEventListener('click', () => this.openCart());
    this.closeCartBtn.addEventListener('click', () => this.closeCart());
    this.cartModal.addEventListener('click', (e) => {
      if (e.target === this.cartModal) this.closeCart();
    });
    
    // Order buttons
    this.orderButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.dataset.productId;
        const name = btn.dataset.productName;
        const price = parseFloat(btn.dataset.productPrice);
        
        this.toggleOrder(id, name, price, btn);
      });
    });
    
    // Load from localStorage
    this.loadOrders();
  }
  
  toggleOrder(id, name, price, btn) {
    if (this.orders[id]) {
      // Remove order
      delete this.orders[id];
      btn.classList.remove('added');
      btn.textContent = 'أضف الطلب';
    } else {
      // Add order
      this.orders[id] = {
        id,
        name,
        price,
        quantity: 1
      };
      btn.classList.add('added');
      btn.textContent = 'إلغاء الطلب';
    }
    
    this.updateCart();
    this.saveOrders();
  }
  
  updateCart() {
    const orderIds = Object.keys(this.orders);
    this.cartCountEl.textContent = orderIds.length;
    
    if (orderIds.length === 0) {
      this.cartItemsEl.innerHTML = '<p class="empty-cart">لا توجد طلبات حالياً</p>';
      this.cartFooterEl.style.display = 'none';
    } else {
      this.cartItemsEl.innerHTML = orderIds.map(id => {
        const order = this.orders[id];
        return `
          <div class="cart-item">
            <div class="cart-item-info">
              <h4>${order.name}</h4>
              <p>${order.price} ريال</p>
            </div>
            <button class="cart-item-remove" data-id="${id}">إزالة</button>
          </div>
        `;
      }).join('');
      
      // Add remove handlers
      this.cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          const productBtn = document.querySelector(`[data-product-id="${id}"]`);
          this.toggleOrder(id, this.orders[id].name, this.orders[id].price, productBtn);
        });
      });
      
      // Calculate total
      const total = orderIds.reduce((sum, id) => sum + this.orders[id].price, 0);
      this.cartTotalEl.textContent = total;
      this.cartFooterEl.style.display = 'grid';
    }
  }
  
  openCart() {
    this.cartModal.classList.add('open');
  }
  
  closeCart() {
    this.cartModal.classList.remove('open');
  }
  
  saveOrders() {
    localStorage.setItem('orders', JSON.stringify(this.orders));
  }
  
  loadOrders() {
    const saved = localStorage.getItem('orders');
    if (saved) {
      this.orders = JSON.parse(saved);
      
      // Update button states
      Object.keys(this.orders).forEach(id => {
        const btn = document.querySelector(`[data-product-id="${id}"]`);
        if (btn) {
          btn.classList.add('added');
          btn.textContent = 'إلغاء الطلب';
        }
      });
      
      this.updateCart();
    }
  }
}

// Initialize order system when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new OrderSystem();
});
