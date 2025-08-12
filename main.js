document.addEventListener('DOMContentLoaded', function() {
    const stars = document.querySelectorAll('.star');
    
    stars.forEach(star => {
      star.addEventListener('click', function() {
        const rating = this.getAttribute('data-rating');
  
        // Toggle the star color on click
        if (this.classList.contains('selected')) {
          // Unselect all stars from this point forward
          for (let i = rating - 1; i < stars.length; i++) {
            stars[i].classList.remove('selected');
          }
        } else {
          // Select stars up to the clicked one
          for (let i = 0; i < rating; i++) {
            stars[i].classList.add('selected');
          }
        }
      });
    });
  });

  
 
