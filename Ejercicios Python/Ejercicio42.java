public class Ejercicio42 {

    public static int[] union(int[] a, int[] b) {
        int[] temp = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;

        while (i < a.length && j < b.length) {
            if (a[i] < b[j]) {
                if (k == 0 || temp[k - 1] != a[i]) {
                    temp[k] = a[i];
                    k++;
                }
                i++;
            } else if (a[i] > b[j]) {
                if (k == 0 || temp[k - 1] != b[j]) {
                    temp[k] = b[j];
                    k++;
                }
                j++;
            } else {
                if (k == 0 || temp[k - 1] != a[i]) {
                    temp[k] = a[i];
                    k++;
                }
                i++;
                j++;
            }
        }

        while (i < a.length) {
            if (k == 0 || temp[k - 1] != a[i]) {
                temp[k] = a[i];
                k++;
            }
            i++;
        }

        while (j < b.length) {
            if (k == 0 || temp[k - 1] != b[j]) {
                temp[k] = b[j];
                k++;
            }
            j++;
        }

        int[] resultado = new int[k];
        for (int x = 0; x < k; x++) {
            resultado[x] = temp[x];
        }
        return resultado;
    }

    public static void main(String[] args) {
        int[] a = {1, 3, 5};
        int[] b = {2, 3, 4};

        System.out.print("Vector A: ");
        for (int n : a) System.out.print(n + " ");
        System.out.println();

        System.out.print("Vector B: ");
        for (int n : b) System.out.print(n + " ");
        System.out.println();

        int[] resultado = union(a, b);

        System.out.print("Union: ");
        for (int n : resultado) System.out.print(n + " ");
        System.out.println();
    }
}