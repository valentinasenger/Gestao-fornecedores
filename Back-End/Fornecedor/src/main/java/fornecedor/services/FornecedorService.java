package fornecedor.services;

import java.util.List;

import org.springframework.stereotype.Service;

import fornecedor.entities.FornecedorEntity;
import fornecedor.repository.FornecedorRepository;

@Service
public class FornecedorService {

    private final FornecedorRepository repository;

    public FornecedorService(FornecedorRepository repository) {
        this.repository = repository;
    }

    public FornecedorEntity cadastrar(FornecedorEntity fornecedor) {

        if (repository.existsByRazaoSocial(fornecedor.getRazaoSocial())) {
            throw new RuntimeException("Razão Social já cadastrada.");
        }

        if (fornecedor.getPrazoEntrega() < 0) {
            throw new RuntimeException("Prazo de entrega não pode ser negativo.");
        }

        if (fornecedor.getSegmento().equalsIgnoreCase("Alimentação")
                && fornecedor.getPrazoEntrega() > 2) {
            throw new RuntimeException(
                    "Fornecedores de Alimentação devem ter prazo máximo de 2 dias.");
        }

        return repository.save(fornecedor);
    }

    public List<FornecedorEntity> listar() {
        return repository.findAll();
    }

    public void excluir(Long id) {
        repository.deleteById(id);
    }
}