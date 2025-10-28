function selectGame(gameName){
 document.getElementById('game').value=gameName;
 window.location.href='#topup';
}
document.getElementById('formTopup').addEventListener('submit',function(e){
 e.preventDefault();
 const game=document.getElementById('game').value;
 const userId=document.getElementById('userId').value;
 const server=document.getElementById('server').value;
 const nominal=document.getElementById('nominal').value;
 const payment=document.getElementById('payment').value;
 const result=document.getElementById('result');
 if(game&&userId&&server&&nominal&&payment){
  result.style.display='block';
  result.innerHTML=`✅ <strong>Transaksi Berhasil!</strong><br>Game: ${game}<br>ID: ${userId}<br>Server: ${server}<br>Nominal: ${nominal}<br>Pembayaran: ${payment}`;
  this.reset();
 }else{alert('Lengkapi semua kolom dulu!')}
});