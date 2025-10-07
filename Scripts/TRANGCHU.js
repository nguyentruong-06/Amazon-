document.addEventListener('DOMContentLoaded', (event) => {
    // Chạy tính toán lần đầu khi trang tải xong
    updateCartTotal();
});

/**
 * Hàm thay đổi số lượng khi nhấn nút + hoặc - (Yêu cầu mới)
 * @param {HTMLButtonElement} buttonElement - Nút (+ hoặc -) được nhấn.
 * @param {number} delta - Giá trị thay đổi (-1 cho giảm, 1 cho tăng).
 */
function changeQuantity(buttonElement, delta) {
    // 1. Tìm input số lượng
    const quantityInput = buttonElement.closest('.quantity-input-group').querySelector('.quantity-input');

    let currentValue = parseInt(quantityInput.value);

    // 2. Tính toán giá trị mới
    let newValue = currentValue + delta;

    // 3. Đảm bảo giá trị không nhỏ hơn 1
    if (newValue < 1) {
        newValue = 1;
    }

    // 4. Cập nhật giá trị và kích hoạt tính toán tổng
    quantityInput.value = newValue;
    updateItemTotal(quantityInput);
}


/**
 * 1.a: Tính giá trị của một mặt hàng trong giỏ khi số lượng thay đổi
 * Hàm này giờ chấp nhận input element hoặc select element.
 * @param {HTMLElement} itemControlElement - Phần tử <input> hoặc <select> của số lượng.
 */
function updateItemTotal(itemControlElement) {
    // 1. Tìm phần tử cha (cart-item)
    const cartItem = itemControlElement.closest('.cart-item');
    if (!cartItem) return;

    // 2. Lấy giá trị số lượng
    const quantity = parseInt(itemControlElement.value);

    // 3. Lấy giá đơn vị từ data attribute (nguồn chính xác)
    const unitPrice = parseFloat(cartItem.getAttribute('data-price'));

    // Kiểm tra và đặt về 1 nếu giá trị không hợp lệ
    if (isNaN(unitPrice) || isNaN(quantity) || quantity < 1) {
        if (itemControlElement.tagName === 'INPUT') {
            itemControlElement.value = 1;
        }
        // Thử lại với giá trị mặc định 1
        return updateItemTotal(itemControlElement);
    }

    // 4. Tính toán và cập nhật hiển thị tổng giá
    const newSubtotal = unitPrice * quantity;
    const itemSubtotalElement = cartItem.querySelector('.item-subtotal');
    itemSubtotalElement.textContent = newSubtotal.toFixed(2);

    // 5. Cập nhật lại tổng giỏ hàng
    updateCartTotal();
}

/**
 * 1.b: Tổng số lượng mặt hàng có trong giỏ hàng và hiển thị lên control tương ứng
 */
function updateCartTotal() {
    const allItems = document.querySelectorAll('.cart-item');
    let grandTotal = 0;
    let totalItems = 0;

    allItems.forEach(item => {
        // Lấy tổng giá và số lượng. Sử dụng `.quantity-input` mới
        const subtotalElement = item.querySelector('.item-subtotal');
        const quantityInput = item.querySelector('.quantity-input');

        if (subtotalElement && quantityInput) {
            const itemSubtotal = parseFloat(subtotalElement.textContent);
            const itemQuantity = parseInt(quantityInput.value);

            if (!isNaN(itemSubtotal)) {
                grandTotal += itemSubtotal;
            }
            if (!isNaN(itemQuantity)) {
                totalItems += itemQuantity;
            }
        }
    });

    // Cập nhật hiển thị ở thanh Subtotal Bar (phần chính)
    document.getElementById('total-items').textContent = totalItems;
    document.getElementById('cart-grand-total').textContent = grandTotal.toFixed(2);

    // Cập nhật hiển thị ở Summary Sidebar (phần tóm tắt)
    document.getElementById('summary-total-items').textContent = totalItems;
    document.getElementById('summary-grand-total').textContent = grandTotal.toFixed(2);
}