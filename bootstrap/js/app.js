// การตรวจฟอร์มและการส่งข้อมูลจำลอง ไม่มีการส่งไปเซิร์ฟเวอร์
const form=document.getElementById('orderForm');
const result=document.getElementById('formResult');
const modal=document.getElementById('productModal');
let selected='';
modal.addEventListener('show.bs.modal', event => {
  const button=event.relatedTarget;
  selected=button.dataset.movie;
  const name=form.elements.movie.options[Number(selected)].text;
  document.getElementById('productModalLabel').textContent=name;
  const image=document.getElementById('modalImage');
  image.src='images/movie-'+selected+'-800.jpg'; image.alt=name;
  document.getElementById('modalDescription').textContent='ดูรายละเอียด '+name+' และเลือกข้อมูลการจองทดลอง ไม่มีการจองหรือชำระเงินจริง';
});
document.getElementById('modalOrder').addEventListener('click',()=>{
  form.elements.movie.value=selected;
  modal.addEventListener('hidden.bs.modal',()=>{
    document.getElementById('order').scrollIntoView(); form.elements.fullname.focus({preventScroll:true});
  },{once:true});
  bootstrap.Modal.getOrCreateInstance(modal).hide();
});
form.addEventListener('submit',event=>{
  event.preventDefault(); result.textContent='';
  if(form.checkValidity()){
    result.textContent='ได้รับคำขอจองตั๋วแล้ว (ตัวอย่าง) — ไม่มีการชำระเงินจริง';
    form.reset(); form.classList.remove('was-validated');
  }else{
    form.classList.add('was-validated'); form.querySelector(':invalid').focus();
  }
});
