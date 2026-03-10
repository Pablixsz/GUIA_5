public class Ejercicio47 {

    public static int[] interseccion(int[] a, int[] b) {
        int[] temp = new int[a.length];
        int cantidad = 0;

        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < b.length; j++) {
                if (a[i] == b[j]) {
                    // Verificar que no este ya en el resultado
                    boolean yaEsta = false;
                    for (int x = 0; x < cantidad; x++) {
                        if (temp[x] == a[i]) {
                            yaEsta = true;
                            break;
                        }
                    }
                    if (!yaEsta) {
                        temp[cantidad] = a[i];
                        cantidad++;
                    }
                    break;
                }
            }
        }

        int[] resultado = new int[cantidad];
        for (int i = 0; i < cantidad; i++) {
            resultado[i] = temp[i];
        }
        return resultado;
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4, 5};
        int[] b = {3, 4, 5, 6, 7};

        System.out.print("Vector A: ");
        for (int n : a) System.out.print(n + " ");
        System.out.println();

        System.out.print("Vector B: ");
        for (int n : b) System.out.print(n + " ");
        System.out.println();

        int[] resultado = interseccion(a, b);

        System.out.print("Interseccion: ");
        for (int n : resultado) System.out.print(n + " ");
        System.out.println();
    }
}