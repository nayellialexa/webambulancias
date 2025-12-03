// Botón de llamar mejorado
document.addEventListener('DOMContentLoaded', function() {
  const btnLlamar = document.getElementById('btnLlamar');
  
  if (btnLlamar) {
    // Agregar efecto de pulso al botón
    btnLlamar.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05)';
    });
    
    btnLlamar.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
    
    // Confirmación antes de llamar (opcional, puedes comentar esto si quieres que llame directamente)
    btnLlamar.addEventListener('click', function(e) {
      // En móviles, el tel: link funciona directamente
      // En desktop, mostrar mensaje
      if (!/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        if (confirm('¿Deseas llamar a Ambulancias Alexander?\nTel: 56 2036 8731')) {
          // Intentar abrir el teléfono
          window.location.href = 'tel:+525620368731';
        }
      }
    });
  }
});

// Manejo del formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const submitBtn = document.getElementById('submitBtn');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Obtener valores del formulario
      const nombre = document.getElementById('nombre').value.trim();
      const email = document.getElementById('email').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const mensaje = document.getElementById('mensaje').value.trim();
      
      // Validación adicional
      if (!nombre || !email || !mensaje) {
        showMessage('Por favor, completa todos los campos requeridos.', 'error');
        return;
      }
      
      // Validar formato de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showMessage('Por favor, ingresa un correo electrónico válido.', 'error');
        return;
      }
      
      // Deshabilitar botón durante el envío
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
      
      // Simular envío (aquí puedes integrar EmailJS, Formspree, o tu backend)
      // Por ahora, simulamos un envío exitoso
      setTimeout(function() {
        // Aquí puedes agregar la integración con EmailJS o tu servicio
        // Ejemplo con EmailJS (descomenta y configura):
        /*
        emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form)
          .then(function() {
            showMessage('¡Mensaje enviado exitosamente! Te responderemos pronto.', 'success');
            form.reset();
          }, function(error) {
            showMessage('Hubo un error al enviar el mensaje. Por favor, intenta de nuevo o contáctanos por teléfono.', 'error');
          })
          .finally(function() {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar mensaje';
          });
        */
        
        // Por ahora, mostramos mensaje de éxito
        showMessage('¡Mensaje enviado exitosamente! Te responderemos pronto a ' + email, 'success');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar mensaje';
        
        // Opcional: Abrir WhatsApp con el mensaje pre-formateado
        // const whatsappText = `Hola, mi nombre es ${nombre}. ${mensaje}`;
        // window.open(`https://wa.me/525620368731?text=${encodeURIComponent(whatsappText)}`, '_blank');
      }, 1000);
    });
  }
  
  function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
    formMessage.style.display = 'block';
    
    // Ocultar mensaje después de 5 segundos
    setTimeout(function() {
      formMessage.style.display = 'none';
    }, 5000);
  }
});

// WhatsApp button: construye la URL (móvil vs escritorio) con mensaje predefinido y abre en nueva pestaña
document.addEventListener('DOMContentLoaded', function () {
  var wa = document.querySelector('.whatsapp');
  if (!wa) return;

  wa.addEventListener('click', function (e) {
    e.preventDefault();
    var phone = wa.dataset.phone || '';
    var text = wa.dataset.text || '';

    // Fallback: si no se pasó teléfono en data-phone, intentar extraer de href
    if (!phone) {
      var href = wa.getAttribute('href') || '';
      phone = href.replace(/\D/g, '');
    }

    // Detectar móvil de forma simple
    var isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    // Construir URL apropiada
    var url = '';
    if (isMobile) {
      // wa.me funciona bien en móviles
      url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
    } else {
      // En escritorio preferimos web.whatsapp.com
      url = 'https://web.whatsapp.com/send?phone=' + phone + '&text=' + encodeURIComponent(text);
    }

    // Abrir en nueva pestaña de forma segura
    window.open(url, '_blank', 'noopener');
  });
});
