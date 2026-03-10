public class Ejercicio41 {
    public static void main(String[] args) {
        int[] vector = {1, 2, 2, 3, 1, 1, 4, 2, 5, 3};

        System.out.print("Vector: ");
        for (int n : vector) System.out.print(n + " ");
        System.out.println();

        int[] numerosUnicos = new int[vector.length];
        int[] frecuencias = new int[vector.length];
        int cantidadUnicos = 0;

        for (int i = 0; i < vector.length; i++) {
            boolean yaContado = false;
            for (int j = 0; j < cantidadUnicos; j++) {
                if (numerosUnicos[j] == vector[i]) {
                    frecuencias[j]++;
                    yaContado = true;
                    break;
                }
            }
            if (!yaContado) {
                numerosUnicos[cantidadUnicos] = vector[i];
                frecuencias[cantidadUnicos] = 1;
                cantidadUnicos++;
            }
        }

        System.out.println("Resultado (numero, frecuencia):");
        for (int i = 0; i < cantidadUnicos; i++) {
            System.out.println("(" + numerosUnicos[i] + ", " + frecuencias[i] + ")");
        }
    }
}