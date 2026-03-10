public class Ejercicio50 {
    public static void main(String[] args) {
        // Vector de n+1 enteros con valores del 1 a n, uno esta duplicado
        // Ejemplo: n=5, vector tiene 6 elementos con valores del 1 al 5
        int[] vector = {1, 3, 4, 2, 5, 3};
        int n = vector.length - 1;

        System.out.print("Vector: ");
        for (int num : vector) System.out.print(num + " ");
        System.out.println();
        System.out.println("n = " + n + " (valores esperados del 1 al " + n + ")");

        // La suma esperada de 1 a n es n*(n+1)/2
        // El duplicado = suma real - suma esperada
        int sumaEsperada = n * (n + 1) / 2;
        int sumaReal = 0;

        for (int i = 0; i < vector.length; i++) {
            sumaReal += vector[i];
        }

        int duplicado = sumaReal - sumaEsperada;

        System.out.println("Suma esperada (1 a " + n + "): " + sumaEsperada);
        System.out.println("Suma real del vector: " + sumaReal);
        System.out.println("Numero duplicado: " + duplicado);
    }
}