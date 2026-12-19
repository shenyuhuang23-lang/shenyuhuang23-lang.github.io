(() => {
  const pages = Array.from(document.querySelectorAll('.page'));
  const links = Array.from(document.querySelectorAll('[data-page]'));
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  const routes = {
    'academic-journey': ['about','academic-journey'], 'research-philosophy': ['about','research-philosophy'],
    'methodological-approach': ['about','methodological-approach'], 'cross-institutional-collaboration': ['about','cross-institutional-collaboration'],
    interests: ['research','research-interests'], skills: ['research','research-skills'],
    experience: ['research','research-experience'], awards: ['education','education-awards'],
    tests: ['education','education-tests'], languages: ['education','education-languages'],
    references: ['cv','cv-references'],
    'ipv-research': ['research','ipv-research'], 'copr-research': ['research','copr-research'], 'emotion-research': ['research','emotion-research'], 'emotion-manuscript': ['manuscripts','emotion-manuscript'],
    'copr-jbr-manuscript': ['manuscripts','copr-jbr-manuscript'], 'talking-manuscript': ['manuscripts','talking-manuscript'], 'responsibility-manuscript': ['manuscripts','responsibility-manuscript'], 'mcm-project': ['projects','mcm-project'],
    'course-projects': ['projects','course-projects'], 'competition-projects': ['projects','competition-projects'], 'workshop-projects': ['projects','workshop-projects'], 'hare-clark-project': ['projects','hare-clark-project'],
  };
  function closeMenu() { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }
  function switchPage(focus=false) {
    let id=location.hash.slice(1)||'home';
    if(id==='content'){document.getElementById('content').focus();return;}
    const route=Object.hasOwn(routes,id)?routes[id]:null;
    const anchor=route?document.getElementById(route[1]):null;
    if(route)id=route[0];
    if(!pages.some(p=>p.id==='page-'+id))id='home';
    pages.forEach(p=>{p.hidden=p.id!=='page-'+id;});
    links.forEach(l=>{if(l.dataset.page===id)l.setAttribute('aria-current','page');else l.removeAttribute('aria-current');});
    document.title=document.getElementById('page-'+id).dataset.title+' | Shenyu Huang';
    closeMenu();
    if(anchor){if(id==='manuscripts'){const abstract=anchor.querySelector('details.paper-abstract');if(abstract)abstract.open=true;}if(focus)anchor.focus({preventScroll:true});anchor.scrollIntoView({block:'start',behavior:'instant'});}
    else if(focus){window.scrollTo({top:0,behavior:'instant'});document.getElementById('content').focus({preventScroll:true});}
  }
  window.addEventListener('hashchange',()=>switchPage(true));
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
  links.forEach(l=>l.addEventListener('click',closeMenu));
  const dialog=document.getElementById('poster-dialog');
  const posterImage=document.getElementById('poster-image');
  const caption=document.getElementById('poster-caption');
  const posterOpen=document.getElementById('poster-open');
  document.querySelectorAll('[data-poster]').forEach(button=>button.addEventListener('click',()=>{
    caption.textContent=button.dataset.caption;
    posterImage.src=button.dataset.poster;posterImage.alt=button.dataset.caption;
    posterOpen.href=button.dataset.poster;dialog.showModal();
  }));
  document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  const locationControls = Array.from(document.querySelectorAll('[data-institution]'));
  const locationDetails = Array.from(document.querySelectorAll('[data-institution-detail]'));
  const locationRoutes = Array.from(document.querySelectorAll('[data-network-route]'));
  function selectInstitution(key) {
    locationControls.forEach(el => {
      const selected = el.dataset.institution === key;
      el.classList.toggle('selected', selected);
      el.setAttribute('aria-pressed', String(selected));
    });
    locationDetails.forEach(el => { el.hidden = el.dataset.institutionDetail !== key; });
    locationRoutes.forEach(el => el.classList.toggle('selected', el.dataset.networkRoute === key || key === 'adelaide'));
  }
  locationControls.forEach(el => {
    el.addEventListener('click', () => selectInstitution(el.dataset.institution));
    if (el.tagName.toLowerCase() === 'g') {
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectInstitution(el.dataset.institution); }
      });
    }
  });
  selectInstitution('adelaide');
  switchPage();
})();
