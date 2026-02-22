const swap = (vetor, i, j) => {
    const temporaria = vetor[i];
    vetor[i] = vetor[j];
    vetor[j] = temporaria;
};

const shuffle = (vetor, trocas) => {
    const tamanho = vetor.length;

    for(let i = 0; i < trocas; i++){
        const pos1 = Math.floor(Math.random() * tamanho);
        const pos2 = Math.floor(Math.random() * tamanho);

        swap(vetor, pos1, pos2);
    }

    return vetor;
};

const bubble_sort = (vetor) => {
    const tamanho = vetor.length;

    for(let i = 0; i < tamanho - 1; i++){
        for(let j = 0; j < tamanho - 1 - i; j++){
            if(vetor[j] > vetor[j+1]){
                swap(vetor, j, j+1);
            }
        }
    }
    return vetor;
};

const selection_sort = (vetor) => {
    const tamanho = vetor.length;

    for(let i = 0; i < tamanho - 1; i++){
        let menor = i;

        for(let j = i+1; j < tamanho; j++){
            if(vetor[j] < vetor[menor]){
                menor = j;
            }
        }

        if(menor !== i){
            swap(vetor, i, menor);
        }
    }

    return vetor;
};

const quick_sort = (vetor, inicio, fim) => {
    if(inicio < fim){
        const  pivotIndex = particionamento(vetor, inicio, fim);
        quick_sort(vetor, inicio, pivotIndex - 1);
        quick_sort(vetor, pivotIndex + 1, fim);
    }

    return vetor;
};

const particionamento = (vetor, inicio, fim) => {
    const pivot = vetor[fim];
    let i = inicio - 1;

    for (let j = inicio; j < fim; j++){
        if(vetor[j] < pivot){
            i++;
            swap(vetor, i, j);
        }
    }

    swap(vetor, i + 1, fim);

    return i+1;
};