var addContactModal = document.getElementById('addContactModal')
var totalContacts = document.getElementById('totalContacts')
var favoritesCount = document.getElementById('favoritesCount')
var emergencyCount = document.getElementById('emergencyCount')
var contactsCount = document.getElementById('contactsCount')
var searchInput = document.getElementById('searchInput')
var addContactBtn = document.getElementById('addContactBtn')
var emergencyList = document.getElementById('emergencyList')
var favoritesList = document.getElementById('favoritesList')

var contactForm = document.getElementById('contactForm')
var photoInput = document.getElementById('photoInput')
var fullName = document.getElementById('fullName')
var phoneNumber = document.getElementById('phoneNumber')
var emailAddress = document.getElementById('emailAddress')
var address = document.getElementById('address')
var group = document.getElementById('group')
var notes = document.getElementById('notes')
var isFavorite = document.getElementById('isFavorite')
var isEmergency = document.getElementById('isEmergency')
var rowData = document.getElementById('rowData')
var addContactModal = document.getElementById('addContactModal');
var updateContactBtn = document.getElementById('updateContactBtn')
var saveContactBtn = document.getElementById('saveContactBtn')
var updateIndex=0;
var contactList = []


if (localStorage.getItem("contacts")){
  contactList=JSON.parse(localStorage.getItem("contacts"))

}
function addContact() {
  var contact = {
    userName: fullName.value,
    userPhone: phoneNumber.value,
    useremail: emailAddress.value,
    userAddress: address.value,
    userGroup: group.value,
    userNotes: notes.value,
    userFav: isFavorite.checked,
    userEmergency: isEmergency.checked


  };
  contactList.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contactList))

  Swal.fire({
  title: "add contact sucessfully",
  icon: "success",
  draggable: true
});

  displayData()

  clearForm()

  closeModal()
}

function closeModal() {
    var modal = bootstrap.Modal.getOrCreateInstance(addContactModal);
    modal.hide();
}
function clearForm() {
  fullName.value = "";
  phoneNumber.value = "";
  emailAddress.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";
  isFavorite.checked = false;
  isEmergency.checked = false;
}



function displayData() {
  if (contactList.length === 0) {
    rowData.innerHTML = `<p class="alert alert-danger text-center">No contacts found</p>`
    favoritesList.innerHTML = "No Data"
    emergencyList.innerHTML = "No Data"
    totalContacts.innerHTML = 0
    favoritesCount.innerHTML = 0
    emergencyCount.innerHTML = 0

    return;
  }

  var allDataBox="";
  var favBox ="";
  var emgBox="";
  
  var favSum=0;
  var emgSum=0;



  for (var i = 0; i < contactList.length; i++) {

    if( contactList[i].userFav){
      favSum++;
      favBox+=`
            <div class="sidebar-contact-card">
                <div class="sidebar-contact-avatar" style="background: #3b82f6">
                  SG
                </div>
                <div class="sidebar-contact-info">
                  <h5>${contactList[i].userName}</h5>
                  <p>${contactList[i].userPhone}</p>
                </div>
                <button class="sidebar-call-btn favorites-call">
                  <i class="fas fa-phone"></i>
                </button>
              </div>
      `;

    }
    
    if(contactList[i].userEmergency){
      emgSum++;
      emgBox+=`
         <div class="sidebar-contact-card">
                <div class="sidebar-contact-avatar" style="background: #3b82f6">
                  SG
                </div>
                <div class="sidebar-contact-info">
                  <h5>${contactList[i].userName}</h5>
                  <p>${contactList[i].userPhone}</p>
                </div>
                <button class="sidebar-call-btn emergency-call">
                  <i class="fas fa-phone"></i>
                </button>
              </div>
      
      `
    }


    allDataBox+=`
      <div class="col-md-6">

                  <div class="contact-card">
                    <div class="contact-header">
                      <div class="contact-avatar bg-primary 
                      ${contactList[i].userFav ? "favorite" : ""}
                      ${contactList[i].userEmergency ? "emergency" : ""}">
                        US


                      </div>
                      <div class="contact-info">
                        <h4>${contactList[i].userName}</h4>
                      </div>
                    </div>
                    <div class="contact-details">
                      <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${contactList[i].userPhone}</span>
                      </div>
                      <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${contactList[i].useremail}</span>
                      </div>
                      <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${contactList[i].userAddress}</span>
                      </div>
                    </div>
                    <div class="contact-tags">
                      <span class="tag family">${contactList[i].userGroup}</span>

                     ${ contactList[i].userEmergency ? 
                      ' <span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency</span> ' : ""
                    
                    }
                    </div>
                    <div class="contact-actions">
                      <button class="contact-action call" title="Call">
                        <i class="fas fa-phone"></i>
                      </button>
                      <button class="contact-action email" title="Email">
                        <i class="fas fa-envelope"></i>
                      </button>
                      <button onclick="toggleFav(${i})"
                      
                      class="contact-action favorite ${contactList[i].userFav ? "active" :""}"
                      
                      title="Favorite">
                        <i class="fas fa-star"></i>
                      </button>
                      <button onclick="toggleEmg(${i})"
                      
                      class="contact-action emergency ${contactList[i].userEmergency ? "active" :""}" title="Emergency">
                        <i class="fas fa-heart"></i>
                      </button>
                      <button class="contact-action" title="Edit" onclick="update(${i})">
                        <i class="fas fa-edit"></i>
                      </button>
                      <button  onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>

                </div>
    
    `
  }

  rowData.innerHTML= allDataBox;
  favoritesList.innerHTML = favBox;
  emergencyList.innerHTML = emgBox;
  totalContacts.innerHTML = contactList.length;
  favoritesCount.innerHTML = favSum ;
  emergencyCount.innerHTML = emgSum;
}

displayData();


function toggleFav(index){

  contactList[index].userFav =!contactList[index].userFav 

  localStorage.setItem("contacts", JSON.stringify(contactList))
  displayData();
}

function toggleEmg(index){
  contactList[index].userEmergency =! contactList[index].userEmergency
  localStorage.setItem("contacts", JSON.stringify(contactList))
  displayData();
}

function deleteContact(index){
  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed){
    contactList.splice(index ,1)
    localStorage.setItem("contacts", JSON.stringify(contactList))
  displayData();

  
    
    
    
    Swal.fire({
    title: "Deleted!",
    text: "Your file has been deleted.",
    icon: "success"
  });}
});
}

function search(){
  var text = searchInput.value ;

  var box ="";

  for (var i=0; i<contactList.length ; i++){
    if (
      contactList[i].userName.toLowerCase().includes(text.toLowerCase()) ||
      contactList[i].userPhone.toLowerCase().includes(text.toLowerCase()) ||
      contactList[i].userAddress.toLowerCase().includes(text.toLowerCase()) ||
      contactList[i].useremail.toLowerCase().includes(text.toLowerCase()) ||
      contactList[i].userGroup.toLowerCase().includes(text.toLowerCase()) 

    ){

      box+= `
         <div class="col-md-6">

                  <div class="contact-card">
                    <div class="contact-header">
                      <div class="contact-avatar bg-primary 
                      ${contactList[i].userFav ? "favorite" : ""}
                      ${contactList[i].userEmergency ? "emergency" : ""}">
                        US


                      </div>
                      <div class="contact-info">
                        <h4>${contactList[i].userName}</h4>
                      </div>
                    </div>
                    <div class="contact-details">
                      <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${contactList[i].userPhone}</span>
                      </div>
                      <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${contactList[i].useremail}</span>
                      </div>
                      <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${contactList[i].userAddress}</span>
                      </div>
                    </div>
                    <div class="contact-tags">
                      <span class="tag family">${contactList[i].userGroup}</span>

                     ${ contactList[i].userEmergency ? 
                      ' <span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency</span> ' : ""
                    
                    }
                    </div>
                    <div class="contact-actions">
                      <button class="contact-action call" title="Call">
                        <i class="fas fa-phone"></i>
                      </button>
                      <button class="contact-action email" title="Email">
                        <i class="fas fa-envelope"></i>
                      </button>
                      <button onclick="toggleFav(${i})"
                      
                      class="contact-action favorite ${contactList[i].userFav ? "active" :""}"
                      
                      title="Favorite">
                        <i class="fas fa-star"></i>
                      </button>
                      <button onclick="toggleEmg(${i})"
                      
                      class="contact-action emergency ${contactList[i].userEmergency ? "active" :""}" title="Emergency">
                        <i class="fas fa-heart"></i>
                      </button>
                      <button class="contact-action" title="Edit" onclick="update(${i})">
                        <i class="fas fa-edit"></i>
                      </button>
                      <button  onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>

                </div>
      `

    }
  }

  rowData.innerHTML= box ;
}

function update(index){

  fullName.value = contactList[index].userName ;
  phoneNumber.value = contactList[index].userPhone;
  emailAddress.value = contactList[index].useremail ;
  address.value = contactList[index].userAddress ;
  group.value = contactList[index].userGroup ;
  notes.value = contactList[index].userNotes ;
  isFavorite.checked = contactList[index].userFav
  isEmergency.checked = contactList[index].userEmergency


  updateContactBtn.classList.remove("d-none")
  saveContactBtn.classList.add("d-none")

  updateIndex=index;

  var modal = bootstrap.Modal.getOrCreateInstance(addContactModal);
    modal.show();


}

function saveUpdate() {
var contact = {
    userName: fullName.value,
    userPhone: phoneNumber.value,
    useremail: emailAddress.value,
    userAddress: address.value,
    userGroup: group.value,
    userNotes: notes.value,
    userFav: isFavorite.checked,
    userEmergency: isEmergency.checked


  };

  contactList.splice(updateIndex , 1 , contact)

  localStorage.setItem("contacts", JSON.stringify(contactList))
  displayData()
  clearForm()
  closeModal()
  updateContactBtn.classList.add("d-none");
  saveContactBtn.classList.remove("d-none");


  Swal.fire({
  title: "contact updated ",
  icon: "success",
  draggable: true
});
 

}