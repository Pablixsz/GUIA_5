public class Ejercicio43 {

    public static int eliminar(int[] vector, int tam, int numero) {
        int nuevoTam = 0;
        for (int i = 0; i < tam; i++) {
            if (vector[i] != numero) {
                vector[nuevoTam] = vector[i];
                nuevoTam++;
            }
        }
        return nuevoTam;
    }

    public static void main(String[] args) {
        int[] vector = {1, 3, 2, 3, 4, 3, 5, 3};
        int tam = 8;
        int numero = 3;

        System.out.print("Vector original: ");
        for (int i = 0; i < tam; i++) System.out.print(vector[i] + " ");
        System.out.println();

        System.out.println("Numero a eliminar: " + numero);

        tam = eliminar(vector, tam, numero);

        System.out.print("Vector resultante: ");
        for (int i = 0; i < tam; i++) System.out.print(vector[i] + " ");
        System.out.println();

        System.out.println("Nuevo tamano del vector: " + tam);
    }
}