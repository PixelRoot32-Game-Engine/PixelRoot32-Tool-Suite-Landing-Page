import { i18n } from '../i18n';
import { Button, icon } from 'pixelroot32-components-landing-page';

export const WaitlistModal = () => {
  return `
    <div id="waitlist-modal" class="fixed inset-0 z-[100] hidden items-center justify-center bg-black/80 p-4">
      <div class="w-full max-w-md bg-background border-2 border-border-ui shadow-block flex flex-col">
        <!-- Window Header -->
        <div class="bg-chrome px-4 py-2 border-b-2 border-border-ui flex justify-between items-center">
          <span class="text-white font-mono text-sm font-bold uppercase tracking-wider">${i18n.t('waitlist.title')}</span>
          <button id="close-modal-btn" class="w-5 h-5 bg-black text-text-muted flex items-center justify-center hover:text-retro transition-colors group">
             <span class="group-hover:text-retro">${icon('cross', 'w-3 h-3')}</span>
          </button>
        </div>
        
        <!-- Window Content -->
        <div class="p-8">
          <div id="waitlist-form-container">
            <p class="text-text-muted font-mono text-sm mb-8 leading-relaxed">
              ${i18n.t('waitlist.subtitle')}
            </p>
            
            <form id="waitlist-form" class="space-y-6">
              <div class="space-y-2">
                <label for="waitlist-email" class="block text-text-muted font-mono text-xs uppercase tracking-widest font-bold">
                  ${i18n.t('waitlist.email_label')}
                </label>
                <input 
                  type="email" 
                  id="waitlist-email" 
                  required 
                  placeholder="${i18n.t('waitlist.email_placeholder')}"
                  class="w-full bg-background border-2 border-border-ui p-3 text-white font-mono text-sm focus:border-primary focus:outline-none transition-colors placeholder:text-text-muted/50"
                >
                <p id="waitlist-error" class="hidden text-retro font-mono text-[10px] uppercase mt-1 tracking-widest"></p>
              </div>
              
              <label class="flex items-center gap-3 cursor-pointer group">
                <div class="relative flex items-center">
                  <input type="checkbox" id="early-access-check" class="sr-only peer">
                  <div class="w-5 h-5 bg-background border-2 border-border-ui peer-checked:bg-retro peer-checked:border-black transition-colors"></div>
                  <span class="absolute left-1 top-1 text-black opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">${icon('check', 'w-3 h-3')}</span>
                </div>
                <span class="text-text-muted font-mono text-xs group-hover:text-white transition-colors">
                  ${i18n.t('waitlist.checkbox')}
                </span>
              </label>
              
              <div class="pt-2">
                ${Button({
                  id: 'waitlist-submit-btn',
                  label: `<span id="submit-text">${i18n.t('waitlist.submit')}</span><span id="submit-loading" class="hidden">Connecting...</span>`,
                  variant: 'primary',
                  className: 'w-full py-4 text-lg'
                })}
                <p class="text-[10px] text-center text-text-muted font-mono mt-4 uppercase tracking-widest">
                  ${i18n.t('waitlist.disclaimer')}
                </p>
              </div>
            </form>
          </div>
          
          <!-- Success Message (Hidden by default) -->
          <div id="waitlist-success-msg" class="hidden py-8 text-center">
            <div class="w-16 h-16 bg-background border-2 border-border-ui flex items-center justify-center mx-auto mb-6">
              <span class="text-secondary">${icon('check', 'w-6 h-6')}</span>
            </div>
            <h3 class="text-white font-mono font-bold text-lg mb-4 uppercase tracking-widest">
              ${i18n.t('waitlist.success')}
            </h3>
            ${Button({
              id: 'success-close-btn',
              label: i18n.t('waitlist.close'),
              variant: 'outline',
              className: 'mt-8 px-8 py-2 text-sm'
            })}
          </div>
        </div>
      </div>
    </div>
  `;
};

export const initWaitlistModal = (container: HTMLElement = document.body) => {
  const modal = container.querySelector('#waitlist-modal');
  const openBtns = container.querySelectorAll('.open-waitlist-btn');
  const closeBtn = container.querySelector('#close-modal-btn');
  const successCloseBtn = container.querySelector('#success-close-btn');
  const form = container.querySelector('#waitlist-form') as HTMLFormElement;
  const formContainer = container.querySelector('#waitlist-form-container');
  const successMsg = container.querySelector('#waitlist-success-msg');
  const submitBtn = container.querySelector('#waitlist-submit-btn') as HTMLButtonElement;
  const submitText = container.querySelector('#submit-text');
  const submitLoading = container.querySelector('#submit-loading');
  const errorMsg = container.querySelector('#waitlist-error');

  const openModal = () => {
    modal?.classList.remove('hidden');
    modal?.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal?.classList.add('hidden');
    modal?.classList.remove('flex');
    document.body.style.overflow = '';
    
    // Reset form after a delay to allow animation to finish
    setTimeout(() => {
      form?.reset();
      formContainer?.classList.remove('hidden');
      successMsg?.classList.add('hidden');
      if (errorMsg) {
        errorMsg.classList.add('hidden');
        errorMsg.textContent = '';
      }
    }, 300);
  };

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  closeBtn?.addEventListener('click', closeModal);
  successCloseBtn?.addEventListener('click', closeModal);
  
  // Close on backdrop click
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (submitBtn) submitBtn.disabled = true;
    if (submitText) submitText.classList.add('hidden');
    if (submitLoading) submitLoading.classList.remove('hidden');
    if (errorMsg) errorMsg.classList.add('hidden');

    try {
      if (errorMsg) {
        errorMsg.textContent = i18n.t('waitlist.unavailable');
        errorMsg.classList.remove('hidden');
      }
    } catch (error) {
      if (errorMsg) {
        errorMsg.textContent = 'Unexpected error. Try again.';
        errorMsg.classList.remove('hidden');
      }
    } finally {
      // Reset loading state
      if (submitBtn) submitBtn.disabled = false;
      if (submitText) submitText.classList.remove('hidden');
      if (submitLoading) submitLoading.classList.add('hidden');
    }
  });
};
