public class Ejercicio48 {
    public static void main(String[] args) {
        int[] vector = {3, 1, 2, 8, 5, 4, 7, 6};

        System.out.print("Vector original: ");
        for (int n : vector) System.out.print(n + " ");
        System.out.println();

        int[] resultado = new int[vector.length];
        int indice = 0;

        // Primero agregar los pares
        for (int i = 0; i < vector.length; i++) {
            if (vector[i] % 2 == 0) {
                resultado[indice] = vector[i];
                indice++;
            }
        }

        // Luego agregar los impares
        for (int i = 0; i < vector.length; i++) {
            if (vector[i] % 2 != 0) {
                resultado[indice] = vector[i];
                indice++;
            }
        }

        System.out.print("Vector reordenado (pares primero): ");
        for (int n : resultado) System.out.print(n + " ");
        System.out.println();
    }
}