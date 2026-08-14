package fornecedor.repository;
import org.springframework.data.jpa.repository.JpaRepository;

import fornecedor.entities.FornecedorEntity;

public interface FornecedorRepository extends JpaRepository<FornecedorEntity, Long> {

    boolean existsByRazaoSocial(String razaoSocial);
}
