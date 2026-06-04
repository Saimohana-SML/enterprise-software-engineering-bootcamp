class OrderService{
    createOrder(order){
        console.log(`Order  created: ${order.id}`);
    }
}
class PaymentService{
    processPayment(order){
        console.log(`Payment processed for: ${order.id}`);
    }
}
class EmailService{
    sendEmail(order){
        console.log(`Sended email to: ${order.id}`);
    }
}
class OrderRepository{
    storeDatabase(order){
        console.log(`Order stored in database for : ${order.id}`);
    }
}

class OrderManagement{
    constructor(orderService,paymentService,emailService,orderRepository){
        this.orderService=orderService;
        this.paymentService=paymentService;
        this.emailService=emailService;
        this.orderRepository=orderRepository;
    }
    placeOrder(order){
        this.orderService.createOrder(order);
        this.paymentService.processPayment(order);
        this.emailService.sendEmail(order);
        this.orderRepository.storeDatabase(order);
    }
}
const manager=new OrderManagement(
    new OrderService(),
    new PaymentService(),
    new EmailService(),
    new OrderRepository(),
)
manager.placeOrder({ id: "ORD001", email: "mar123mail.com" });
manager.placeOrder({id:"ORD002",email:"sai214@gmail.com"});

