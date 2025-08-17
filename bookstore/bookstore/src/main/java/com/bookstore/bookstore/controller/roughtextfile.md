import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.Optional;

@SpringBootApplication
public class BookstoreApplication implements CommandLineRunner {

    public static void main(String[] args) {
        SpringApplication.run(BookstoreApplication.class, args);
    }

    @Autowired
    private BookRepository bookRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private OrderRepository orderRepository;

    @Override
    public void run(String... args) throws Exception {
        // Create some initial data for demonstration purposes
        User user1 = new User(null, "johndoe", "john.doe@example.com", null);
        User user2 = new User(null, "janedoe", "jane.doe@example.com", null);
        userRepository.saveAll(List.of(user1, user2));

        Book book1 = new Book(null, "The Lord of the Rings", "J.R.R. Tolkien", "Fantasy", 29.99);
        Book book2 = new Book(null, "The Hitchhiker's Guide to the Galaxy", "Douglas Adams", "Sci-Fi", 15.50);
        bookRepository.saveAll(List.of(book1, book2));

        Order order1 = new Order(null, user1, Set.of(book1), 45.49, LocalDateTime.now());
        Order order2 = new Order(null, user2, Set.of(book2, book1), 45.49, LocalDateTime.now());
        orderRepository.saveAll(List.of(order1, order2));
    }
}

// --- Data Models (Entities) ---
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
class Book {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;
private String title;
private String author;
private String genre;
private double price;
}

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
class User {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;
private String username;
private String email;
@OneToMany(mappedBy = "user")
private Set<Order> orders;
}

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
class Order {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;
@ManyToOne
private User user;
@OneToMany
private Set<Book> books;
private double totalAmount;
private LocalDateTime orderDate;
}

// --- Repositories ---
@Repository
interface BookRepository extends JpaRepository<Book, Long> {}

@Repository
interface UserRepository extends JpaRepository<User, Long> {}

@Repository
interface OrderRepository extends JpaRepository<Order, Long> {}

// --- Controllers ---
@RestController
@RequestMapping("/api/books")
class BookController {
@Autowired
private BookRepository bookRepository;

    @GetMapping
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    @GetMapping("/{id}")
    public Optional<Book> getBookById(@PathVariable Long id) {
        return bookRepository.findById(id);
    }

    @PostMapping
    public Book createBook(@RequestBody Book book) {
        return bookRepository.save(book);
    }

    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Long id, @RequestBody Book updatedBook) {
        return bookRepository.findById(id)
                .map(book -> {
                    book.setTitle(updatedBook.getTitle());
                    book.setAuthor(updatedBook.getAuthor());
                    book.setGenre(updatedBook.getGenre());
                    book.setPrice(updatedBook.getPrice());
                    return bookRepository.save(book);
                })
                .orElseGet(() -> {
                    updatedBook.setId(id);
                    return bookRepository.save(updatedBook);
                });
    }

    @DeleteMapping("/{id}")
    public void deleteBook(@PathVariable Long id) {
        bookRepository.deleteById(id);
    }
}

@RestController
@RequestMapping("/api/users")
class UserController {
@Autowired
private UserRepository userRepository;

    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/{id}")
    public Optional<User> getUserById(@PathVariable Long id) {
        return userRepository.findById(id);
    }

    @PostMapping
    public User createUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
        return userRepository.findById(id)
                .map(user -> {
                    user.setUsername(updatedUser.getUsername());
                    user.setEmail(updatedUser.getEmail());
                    return userRepository.save(user);
                })
                .orElseGet(() -> {
                    updatedUser.setId(id);
                    return userRepository.save(updatedUser);
                });
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
    }
}

@RestController
@RequestMapping("/api/orders")
class OrderController {
@Autowired
private OrderRepository orderRepository;

    @GetMapping
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @GetMapping("/{id}")
    public Optional<Order> getOrderById(@PathVariable Long id) {
        return orderRepository.findById(id);
    }

    @PostMapping
    public Order createOrder(@RequestBody Order order) {
        return orderRepository.save(order);
    }

    @PutMapping("/{id}")
    public Order updateOrder(@PathVariable Long id, @RequestBody Order updatedOrder) {
        return orderRepository.findById(id)
                .map(order -> {
                    order.setUser(updatedOrder.getUser());
                    order.setBooks(updatedOrder.getBooks());
                    order.setTotalAmount(updatedOrder.getTotalAmount());
                    return orderRepository.save(order);
                })
                .orElseGet(() -> {
                    updatedOrder.setId(id);
                    return orderRepository.save(updatedOrder);
                });
    }

    @DeleteMapping("/{id}")
    public void deleteOrder(@PathVariable Long id) {
        orderRepository.deleteById(id);
    }
}
