public class Ejercicio44 {

    static int[] subconjunto;
    static boolean encontrado = false;

    public static void buscar(int[] vector, int indice, int sumaActual, int objetivo, int[] actual, int tamActual) {
        if (sumaActual == objetivo) {
            encontrado = true;
            subconjunto = new int[tamActual];
            for (int i = 0; i < tamActual; i++) {
                subconjunto[i] = actual[i];
            }
            return;
        }

        if (indice == vector.length || sumaActual > objetivo || encontrado) {
            return;
        }

        actual[tamActual] = vector[indice];
        buscar(vector, indice + 1, sumaActual + vector[indice], objetivo, actual, tamActual + 1);

        buscar(vector, indice + 1, sumaActual, objetivo, actual, tamActual);
    }

    public static void main(String[] args) {
        int[] vector = {3, 1, 5, 9, 12};
        int S = 14;

        System.out.print("Vector: ");
        for (int n : vector) System.out.print(n + " ");
        System.out.println();
        System.out.println("Valor S buscado: " + S);

        int[] actual = new int[vector.length];
        buscar(vector, 0, 0, S, actual, 0);

        if (encontrado) {
            System.out.print("Subconjunto encontrado con suma " + S + ": ");
            for (int n : subconjunto) System.out.print(n + " ");
            System.out.println();
        } else {
            System.out.println("No existe subconjunto con suma " + S);
        }
    }
}