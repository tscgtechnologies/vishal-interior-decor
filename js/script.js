const businessConfig={businessName:"Vishal Interior Decor Durgapur",phone:"+919475752828",whatsappNumber:"919475752828",googleRating:"3.9",googleReviewCount:"30",experienceClaimVerified:false,portfolioImagesVerified:false,whatsappVerified:false};
const services=[
["Complete Home Interiors","Coordinated planning for living rooms, bedrooms, kitchens, furniture, storage, lighting and other home areas."],
["Modular Kitchen Design","Kitchen layouts, cabinets, storage, work surfaces and finishes based on available space and everyday requirements."],
["Living Room Interiors","Television units, wall treatments, seating layouts, display storage, lighting and decorative finishes."],
["Bedroom Interiors","Bed units, wardrobes, study areas, bedside storage, ceiling design and coordinated room finishes."],
["Custom Wardrobes","Sliding or hinged wardrobe concepts based on room dimensions, storage requirements and preferred finishes."],
["Television Units","Custom television-wall designs with storage, display shelving, wall panels and lighting."],
["Study Units and Workspaces","Compact study desks, overhead storage, shelves and work-from-home furniture concepts."],
["Dining and Foyer Areas","Dining layouts, entrance storage, feature walls and decorative furniture requirements."],
["False Ceiling and Lighting","Ceiling-design, recessed-lighting and concealed-lighting enquiries for different room types."],
["Office Interiors","Reception areas, workstations, cabins, storage and visual interior requirements for office spaces."],
["Custom Furniture and Storage","Cabinets, shelves, display units, beds, workstations and space-saving storage enquiries."],
["Interior Renovation","Interior-upgrade and redesign enquiries for existing homes, offices or selected rooms."]
];
const portfolio=[
{title:"Contemporary Modular Kitchen",image:"modular-kitchen.webp",category:"kitchen",label:"Kitchen",desc:"Warm neutral kitchen design with integrated storage, island workspace and concealed lighting."},
{title:"Bedroom with Wardrobe and Study",image:"bedroom-wardrobe-study.webp",category:"bedroom study",label:"Bedroom",desc:"Bedroom layout combining wardrobe storage, study desk and built-in furniture."},
{title:"Wooden Television Unit",image:"wooden-tv-unit.webp",category:"living",label:"Living Room",desc:"Television-wall concept with display storage and coordinated wood finishes."},
{title:"Blue and White Wardrobe",image:"blue-white-wardrobe.webp",category:"wardrobe",label:"Wardrobe",desc:"Full-height wardrobe with contrast finishes, drawers and illuminated side storage."},
{title:"Living Room Television Wall",image:"living-room-tv-wall.webp",category:"living",label:"Living Room",desc:"Living-room concept with wall panels, television storage and warm ceiling lighting."},
{title:"Mirror Feature Living Room",image:"mirror-feature-living-room.webp",category:"living",label:"Living Room",desc:"Living area with mirrored feature wall, illuminated niches and coordinated seating."},
{title:"Office Reception Concept",image:"office-reception.webp",category:"commercial",label:"Commercial",desc:"Compact office reception layout with seating, storage and modern wall treatment."}
];
const faqs=[
["What types of interior projects can I discuss?","You may enquire about complete home interiors, modular kitchens, living rooms, bedrooms, wardrobes, television units, study units, offices and renovation. Final availability must be confirmed."],
["Can I send my floor plan?","Yes. A floor plan, approximate dimensions and current property photographs can make the initial discussion more useful."],
["Can I send reference images?","Yes. Reference images can help explain the preferred colours, furniture, lighting and design style."],
["How is interior pricing calculated?","Pricing normally depends on property size, rooms, materials, furniture, hardware, design complexity and execution scope."],
["Do you provide modular-kitchen services?","The business profile mentions modular kitchens. Final layout, material, hardware, scope and pricing must be confirmed directly."],
["Do you provide office interiors?","The available business information mentions office setups. Share the office location, size and requirements to confirm availability."],
["Can I request only one room?","Customers may discuss complete-home interiors or selected-room requirements, subject to the business’s current project policy."],
["Do you provide 3D interior design?","No verified information about 3D-design charges, deliverables or revisions has been supplied. Confirm this directly before proceeding."],
["How long does a project take?","Project timelines depend on project size, site readiness, design approval, material availability and execution scope."],
["Do you provide a warranty?","No verified warranty information has been supplied. Confirm material, hardware, workmanship and after-service terms in writing."],
["Which areas do you serve?","The verified business location is Durgapur. Contact the business to confirm availability for your exact area."],
["What are the working hours?","The listing currently indicates closing at 9:00 PM. Please call to confirm today’s opening and closing time."],
["Where is the business located?","Vishal Interior Decor Durgapur is located on Jadabendra Panja Avenue, Muchipara Industrial Area, Durgapur, West Bengal 713212."]
];
const waUrl=message=>"https://wa.me/"+businessConfig.whatsappNumber+"?text="+encodeURIComponent(message);
const servicesGrid=document.querySelector("#services-grid");
services.forEach(([name,desc],i)=>{const a=document.createElement("article");a.className="service-card reveal";a.innerHTML='<span class="icon" aria-hidden="true">'+String(i+1).padStart(2,"0")+'</span><h3>'+name+'</h3><p>'+desc+'</p><a target="_blank" rel="noopener" href="'+waUrl("Hello "+businessConfig.businessName+", I would like to enquire about "+name.toLowerCase()+". Please share the next steps.")+'">Enquire About This Service →</a>';servicesGrid.append(a)});
const portfolioGrid=document.querySelector("#portfolio-grid");
portfolio.forEach((item,i)=>{const b=document.createElement("button");b.className="portfolio-card reveal";b.dataset.category=item.category;b.dataset.index=i;b.setAttribute("aria-label","View "+item.title);b.innerHTML='<img src="assets/images/'+item.image+'" width="680" height="460" loading="lazy" decoding="async" alt="'+item.title+' interior design concept"><span class="portfolio-card__body"><span class="badge">'+(businessConfig.portfolioImagesVerified?"Verified Project":"Design Concept")+' · '+item.label+'</span><h3>'+item.title+'</h3><p>'+item.desc+'</p></span>';portfolioGrid.append(b)});
if(businessConfig.experienceClaimVerified)document.querySelector("#experience-claim").hidden=false;
if(businessConfig.portfolioImagesVerified)document.querySelector("#portfolio-note").textContent="Selected interior designs and completed project work.";
document.querySelectorAll("[data-wa]").forEach(a=>a.href=waUrl(a.dataset.wa));
document.querySelector("[data-wa-template]").href=waUrl(document.querySelector(".message-preview pre").textContent);
const menu=document.querySelector(".nav"),toggle=document.querySelector(".menu-toggle");
function closeMenu(){menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");document.body.classList.remove("lock");toggle.focus()}
function openMenu(){menu.classList.add("open");toggle.setAttribute("aria-expanded","true");document.body.classList.add("lock");menu.querySelector(".nav__close").focus()}
toggle.addEventListener("click",()=>menu.classList.contains("open")?closeMenu():openMenu());
menu.querySelector(".nav__close").addEventListener("click",closeMenu);
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{if(menu.classList.contains("open"))closeMenu()}));
document.addEventListener("click",e=>{if(menu.classList.contains("open")&&!menu.contains(e.target)&&!toggle.contains(e.target))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(menu.classList.contains("open"))closeMenu();if(!lightbox.hidden)closeLightbox()}});
const header=document.querySelector(".header"),backTop=document.querySelector(".back-top");
addEventListener("scroll",()=>{header.classList.toggle("scrolled",scrollY>20);backTop.classList.toggle("show",scrollY>650)},{passive:true});
backTop.addEventListener("click",()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));
const sections=[...document.querySelectorAll("main section[id],header[id]")],navLinks=[...document.querySelectorAll(".nav a")];
const activeObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navLinks.forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}),{rootMargin:"-40% 0px -55%"});
sections.forEach(s=>activeObserver.observe(s));
const revealObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
document.querySelectorAll(".filters button").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active"));btn.classList.add("active");document.querySelectorAll(".portfolio-card").forEach(c=>c.hidden=btn.dataset.filter!=="all"&&!c.dataset.category.split(" ").includes(btn.dataset.filter))}));
const lightbox=document.querySelector("#lightbox"),lbImg=lightbox.querySelector("img"),lbTitle=lightbox.querySelector("h2"),lbText=lightbox.querySelector("p"),lbBadge=lightbox.querySelector(".badge");let current=0,lastFocus;
function visibleIndexes(){return[...document.querySelectorAll(".portfolio-card:not([hidden])")].map(c=>+c.dataset.index)}
function openLightbox(i){current=i;lastFocus=document.activeElement;const p=portfolio[i];lbImg.src="assets/images/"+p.image;lbImg.alt=p.title+" interior design concept";lbTitle.textContent=p.title;lbText.textContent=p.desc;lbBadge.textContent=(businessConfig.portfolioImagesVerified?"Verified Project":"Design Concept")+" · "+p.label;lightbox.hidden=false;document.body.classList.add("lock");lightbox.querySelector(".lightbox__close").focus()}
function closeLightbox(){lightbox.hidden=true;document.body.classList.remove("lock");if(lastFocus)lastFocus.focus()}
function stepLightbox(dir){const arr=visibleIndexes();let pos=arr.indexOf(current);openLightbox(arr[(pos+dir+arr.length)%arr.length])}
portfolioGrid.addEventListener("click",e=>{const c=e.target.closest(".portfolio-card");if(c)openLightbox(+c.dataset.index)});
lightbox.querySelector(".lightbox__close").addEventListener("click",closeLightbox);lightbox.querySelector(".lightbox__backdrop").addEventListener("click",closeLightbox);lightbox.querySelector(".lightbox__prev").addEventListener("click",()=>stepLightbox(-1));lightbox.querySelector(".lightbox__next").addEventListener("click",()=>stepLightbox(1));
lightbox.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")stepLightbox(-1);if(e.key==="ArrowRight")stepLightbox(1);if(e.key==="Tab"){const f=[...lightbox.querySelectorAll("button")];if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
const accordion=document.querySelector("#accordion");
faqs.forEach((f,i)=>{const item=document.createElement("div");item.className="accordion-item";item.innerHTML='<button class="accordion-button" aria-expanded="'+(i===0)+'" aria-controls="faq-'+i+'">'+f[0]+'</button><div class="accordion-panel" id="faq-'+i+'" '+(i?"hidden":"")+'><p>'+f[1]+'</p></div>';accordion.append(item)});
accordion.addEventListener("click",e=>{const b=e.target.closest(".accordion-button");if(!b)return;const was=b.getAttribute("aria-expanded")==="true";accordion.querySelectorAll(".accordion-button").forEach(x=>{x.setAttribute("aria-expanded","false");document.querySelector("#"+x.getAttribute("aria-controls")).hidden=true});if(!was){b.setAttribute("aria-expanded","true");document.querySelector("#"+b.getAttribute("aria-controls")).hidden=false}});
accordion.addEventListener("keydown",e=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;const bs=[...accordion.querySelectorAll("button")],i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();if(e.key==="Home")bs[0].focus();else if(e.key==="End")bs.at(-1).focus();else bs[(i+(e.key==="ArrowDown"?1:-1)+bs.length)%bs.length].focus()});
const form=document.querySelector("#enquiry-form");let submitting=false;
form.addEventListener("submit",e=>{e.preventDefault();if(submitting)return;let valid=true;form.querySelectorAll("[required]").forEach(x=>{const err=x.parentElement.querySelector(".error");let msg=x.value.trim()?"":"This field is required.";if(x.name==="phone"&&x.value.trim()&&!/^(?:\+91|91)?[6-9]\d{9}$/.test(x.value.replace(/[\s-]/g,"")))msg="Enter a valid 10-digit Indian phone number.";x.classList.toggle("invalid",!!msg);err.textContent=msg;if(msg)valid=false});if(!valid){form.querySelector(".invalid").focus();form.querySelector(".form-status").textContent="Please correct the highlighted fields.";return}const d=new FormData(form);const msg=["Hello "+businessConfig.businessName+",","","I would like to discuss an interior project.","","Name: "+d.get("name"),"Phone: "+d.get("phone"),"Project Location: "+d.get("location"),"Property Type: "+d.get("propertyType"),"Property Status: "+d.get("status"),"Service Required: "+d.get("service"),"Approximate Size: "+(d.get("size")||"Not specified"),"Rooms Required: "+(d.get("rooms")||"Not specified"),"Expected Budget: "+d.get("budget"),"Expected Start Time: "+d.get("timeline"),"Additional Requirement: "+(d.get("message")||"Not specified"),d.get("hasFiles")?"":"I do not currently have a floor plan or reference images to share.",d.get("hasFiles")?"I can also share my floor plan or reference images through WhatsApp.":"","Please share the next steps."].filter(Boolean).join("\n");submitting=true;form.querySelector(".form-status").textContent="Opening WhatsApp…";window.open(waUrl(msg),"_blank","noopener");setTimeout(()=>{submitting=false;form.querySelector(".form-status").textContent=""},1500)});
form.addEventListener("reset",()=>setTimeout(()=>{form.querySelectorAll(".error").forEach(x=>x.textContent="");form.querySelectorAll(".invalid").forEach(x=>x.classList.remove("invalid"));form.querySelector(".form-status").textContent=""},0));
const address="Vishal Interior Decor Durgapur, Jadabendra Panja Avenue, Muchipara, Industrial Area, Durgapur, West Bengal 713212",copyBtn=document.querySelector("#copy-address"),copyStatus=document.querySelector("#copy-status");
copyBtn.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(address);copyBtn.textContent="Address Copied";copyStatus.textContent="Address copied to clipboard."}catch{copyStatus.textContent="Copy failed. Please select the address above."}setTimeout(()=>{copyBtn.textContent="Copy Address";copyStatus.textContent=""},2000)});
document.querySelector("#year").textContent=new Date().getFullYear();
addEventListener("error",e=>{if(e.target instanceof HTMLImageElement){e.target.alt="Image unavailable";e.target.style.background="#e7e0d7"}},true);
