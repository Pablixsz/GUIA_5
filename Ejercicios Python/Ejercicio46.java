public class Ejercicio46 {

    public static void rotarDerecha(int[] vector, int k) {
        int n = vector.length;
        k = k % n; // por si k es mayor que el tamano del vector

        invertir(vector, 0, n - 1);
        invertir(vector, 0, k - 1);
        invertir(vector, k, n - 1);
    }

    public static void invertir(int[] vector, int inicio, int fin) {
        while (inicio < fin) {
            int temp = vector[inicio];
            vector[inicio] = vector[fin];
            vector[fin] = temp;
            inicio++;
            fin--;
        }
    }

    public static void main(String[] args) {
        int[] vector = {1, 2, 3, 4, 5};
        int k = 2;

        System.out.print("Vector original: ");
        for (int n : vector) System.out.print(n + " ");
        System.out.println();
        System.out.println("Rotacion a la derecha " + k + " posiciones:");

        rotarDerecha(vector, k);

        System.out.print("Vector rotado: ");
        for (int n : vector) System.out.print(n + " ");
        System.out.println();
    }
}