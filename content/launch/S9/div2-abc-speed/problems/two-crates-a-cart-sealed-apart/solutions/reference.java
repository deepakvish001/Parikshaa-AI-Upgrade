import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest number of carts.
    static int fewestCarts(int W, int[] w, int[] sealed) {
        int n = w.length, np = 0, nq = 0;
        int[] p = new int[n], q = new int[n];
        for (int i = 0; i < n; i++) {
            if (sealed[i] == 1) q[nq++] = w[i];
            else p[np++] = w[i];
        }
        Arrays.sort(p, 0, np);
        Arrays.sort(q, 0, nq);
        int pl = 0, ql = 0, carts = 0;
        while (pl < np || ql < nq) {
            carts++;
            if (ql < nq && (pl >= np || q[nq - 1] >= p[np - 1])) {
                int x = q[--nq];  // viz: sealed
                if (pl < np && x + (long) p[pl] <= W) pl++;
            } else {
                int x = p[--np];  // viz: normal
                if (ql < nq && x + (long) q[ql] <= W) ql++;
                else if (pl < np && x + (long) p[pl] <= W) pl++;
            }
        }
        return carts;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), W = in.nextInt();
        int[] w = new int[n], sealed = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) sealed[i] = in.nextInt();
        System.out.println(fewestCarts(W, w, sealed));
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
