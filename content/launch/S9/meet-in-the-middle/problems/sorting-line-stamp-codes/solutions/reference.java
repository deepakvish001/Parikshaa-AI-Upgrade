import java.io.*;
import java.util.*;

public class Main {
    // all codes after one more station; undo walks the station backwards
    static int[] step(int[] codes, int add, int mix, boolean undo) {
        int mask = (1 << 30) - 1;
        int size = codes.length;
        int[] out = new int[size * 2];
        for (int k = 0; k < size; k++) {
            out[k] = (undo ? codes[k] - add : codes[k] + add) & mask;
            out[size + k] = codes[k] ^ mix;
        }
        return out;
    }
    static long countSettings(int n, int s, int t, int[] a, int[] b) {
        int half = n / 2;
        int[] front = {s};
        for (int i = 0; i < half; i++) front = step(front, a[i], b[i], false);
        int[] back = {t};
        for (int i = n - 1; i >= half; i--) {
            back = step(back, a[i], b[i], true);  // viz: undo
        }
        Arrays.sort(front);
        Arrays.sort(back);
        long total = 0;
        int i = 0;
        for (int k = 0; k < back.length; ) {
            int y = back[k];
            int same = 0;
            while (k < back.length && back[k] == y) { k++; same++; }
            while (i < front.length && front[i] < y) i++;
            int found = 0;
            while (i < front.length && front[i] == y) { i++; found++; }
            total += (long) same * found;  // viz: meet
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int s = in.nextInt();
        int t = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        System.out.println(countSettings(n, s, t, a, b));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
