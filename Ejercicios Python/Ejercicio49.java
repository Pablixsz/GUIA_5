public class Ejercicio49 {
    public static void main(String[] args) {
        int[] vector = {1, 3, 5, 2, 2, 1, 6};

        System.out.print("Vector: ");
        for (int n : vector) System.out.print(n + " ");
        System.out.println();

        int puntoEquilibrio = -1;

        for (int i = 0; i < vector.length; i++) {
            int sumaIzquierda = 0;
            int sumaDerecha = 0;

            for (int j = 0; j < i; j++) {
                sumaIzquierda += vector[j];
            }

            for (int j = i + 1; j < vector.length; j++) {
                sumaDerecha += vector[j];
            }

            if (sumaIzquierda == sumaDerecha) {
                puntoEquilibrio = i;
                break;
            }
        }

        if (puntoEquilibrio != -1) {
            System.out.println("Punto de equilibrio en el indice: " + puntoEquilibrio);
            System.out.println("Valor en ese indice: " + vector[puntoEquilibrio]);
        } else {
            System.out.println("No existe punto de equilibrio en el vector.");
        }
    }
}