import java.io.*;
import java.util.*;

public class Main {
    // a[0..n-1] are the periods. Return {chain number from 1, T / T'}.
    static int[] dropOne(int n, int[] a) {
        int top = 1;
        for (int x : a) top = Math.max(top, x);
        int[] spf = new int[top + 1];
        for (int p = 2; p <= top; p++) {
            if (spf[p] != 0) continue;
            for (int m = p; m <= top; m += p) {
                if (spf[m] == 0) spf[m] = p;
            }
        }
        int[] first = new int[top + 1];
        int[] second = new int[top + 1];
        Arrays.fill(first, 1);
        Arrays.fill(second, 1);
        for (int v : a) {
            int x = v;
            while (x > 1) {
                int p = spf[x], q = 1;
                while (x % p == 0) {
                    x /= p;
                    q *= p;
                }
                if (q >= first[p]) {
                    second[p] = first[p];
                    first[p] = q;
                } else if (q > second[p]) {
                    second[p] = q;
                }
            }
        }
        int best = 0, pick = 0;
        for (int i = 0; i < n; i++) {
            int x = a[i], gain = 1;
            while (x > 1) {
                int p = spf[x], q = 1;
                while (x % p == 0) {
                    x /= p;
                    q *= p;
                }
                if (q == first[p]) {
                    gain *= q / second[p];  // viz: gap
                }
            }
            if (gain > best) {  // viz: chain
                best = gain;
                pick = i + 1;
            }
        }
        return new int[] {pick, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = dropOne(n, a);
        System.out.println(answer[0] + " " + answer[1]);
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
