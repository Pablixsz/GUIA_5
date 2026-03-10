import java.util.Arrays;

public class Ejercicio45 {
    public static void main(String[] args) {
        int[] vector = {1, 2, 3, 4, 5};

        System.out.print("Vector original: ");
        for (int n : vector) System.out.print(n + " ");
        System.out.println();

        // Ordenar el vector primero
        Arrays.sort(vector);

        // Reorganizar: intercalar menor y mayor alternadamente
        // Resultado: valle, pico, valle, pico...
        int[] resultado = new int[vector.length];
        int izquierda = 0;
        int derecha = vector.length - 1;

        for (int i = 0; i < vector.length; i++) {
            if (i % 2 == 0) {
                resultado[i] = vector[izquierda];
                izquierda++;
            } else {
                resultado[i] = vector[derecha];
                derecha--;
            }
        }

        System.out.print("Vector con picos y valles: ");
        for (int n : resultado) System.out.print(n + " ");
        System.out.println();
    }
}