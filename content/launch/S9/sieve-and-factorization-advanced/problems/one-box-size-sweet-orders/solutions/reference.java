import java.io.*;
import java.util.*;

public class Main {
    // a[0..n-1] are the orders. Return {box size, total cost}.
    static long[] bestBox(int n, int c, int[] a) {
        int top = 1;
        for (int v : a) top = Math.max(top, v);
        int[] above = new int[top + 1];
        for (int v : a) above[v - 1]++;
        for (int x = top - 1; x >= 0; x--) above[x] += above[x + 1];
        long best = Long.MAX_VALUE;
        int pick = 0;
        for (int k = 1; k <= top; k++) {
            long boxes = 0;
            for (int x = 0; x < top; x += k) boxes += above[x];
            long cost = boxes * (c + k);  // viz: cost
            if (cost < best) {  // viz: keep
                best = cost;
                pick = k;
            }
        }
        return new long[] {pick, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] answer = bestBox(n, c, a);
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
