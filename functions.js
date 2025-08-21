const menuBtn = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-nav');

menuBtn?.addEventListener('click', () => {
  mobileNav?.classList.toggle('hidden');
});

// Toggle logic for subscription plans
const monthlyBtn = document.getElementById('monthlyBtn');
const yearlyBtn = document.getElementById('yearlyBtn');
const monthlyPlans = document.querySelectorAll('.plan-monthly');
const yearlyPlans = document.querySelectorAll('.plan-yearly');

monthlyBtn.addEventListener('click', () => {
  monthlyBtn.classList.add('bg-purple-600', 'text-white');
  monthlyBtn.classList.remove('bg-gray-200', 'text-gray-800');
  yearlyBtn.classList.remove('bg-purple-600', 'text-white');
  yearlyBtn.classList.add('bg-gray-200', 'text-gray-800');
  monthlyPlans.forEach(p => p.classList.remove('hidden'));
  yearlyPlans.forEach(p => p.classList.add('hidden'));
});

yearlyBtn.addEventListener('click', () => {
  yearlyBtn.classList.add('bg-purple-600', 'text-white');
  yearlyBtn.classList.remove('bg-gray-200', 'text-gray-800');
  monthlyBtn.classList.remove('bg-purple-600', 'text-white');
  monthlyBtn.classList.add('bg-gray-200', 'text-gray-800');
  yearlyPlans.forEach(p => p.classList.remove('hidden'));
  monthlyPlans.forEach(p => p.classList.add('hidden'));
});

// Accordion toggle logic
document.querySelectorAll('.accordion-toggle').forEach(btn => {
  btn.addEventListener('click', function() {
    const content = this.nextElementSibling;
    const icon = this.querySelector('.fa');
    if (content.classList.contains('hidden')) {
      // Close all
      document.querySelectorAll('.accordion-content').forEach(c => c.classList.add('hidden'));
      document.querySelectorAll('.accordion-toggle .fa').forEach(i => i.classList.remove('rotate-180'));
      // Open this
      content.classList.remove('hidden');
      icon.classList.add('rotate-180');
    } else {
      content.classList.add('hidden');
      icon.classList.remove('rotate-180');
    }
  });
});