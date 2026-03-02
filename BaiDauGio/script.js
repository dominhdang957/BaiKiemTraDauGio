const contactForm = document.querySelector(".contact-form");
const inputName = document.querySelector("#contact-name");
const inputPhone = document.querySelector("#contact-phone");
const inputEmail = document.querySelector("#contact-email");
const tableSection = document.querySelector(".table-section");

contactForm.addEventListener("submit",(event) => {
    event.preventDefault();
    const inputNameValue = inputName.value;
    const inputPhoneValue = inputPhone.value;
    const inputEmailValue = inputEmail.value;
    let addContactForm;
     addContactForm= `
    <tr>
                <td>6</td>
                <td>${inputNameValue}</td>
                <td>${inputPhoneValue}</td>
                <td>${inputEmailValue}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete">Xóa</button>
                  </div>
                </td>
              </tr>
    `

    
    

})