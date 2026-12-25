import java.io.*;
import java.util.*;

public class Main {
    // h is the plan in order, r the reaches. Return how many heights each athlete clears.
    static int[] heightsCleared(int n, int[] h, int q, int[] r) {
        long[] tall = new long[n];
        for (int i = 0; i < n; i++) tall[i] = (long) h[i] * 1000000 + i;
        long[] ask = new long[q];
        for (int j = 0; j < q; j++) ask[j] = (long) r[j] * 1000000 + j;
        Arrays.sort(tall);
        Arrays.sort(ask);
        int none = n + 1;
        int a = none, b = none, c = none;
        int left = n - 1;
        int[] answer = new int[q];
        for (int k = q - 1; k >= 0; k--) {
            int j = (int) (ask[k] % 1000000);
            while (left >= 0 && tall[left] / 1000000 > r[j]) {
                int at = (int) (tall[left--] % 1000000) + 1;  // viz: add
                if (at < a) {
                    c = b;
                    b = a;
                    a = at;
                } else if (at < b) {
                    c = b;
                    b = at;
                } else if (at < c) {
                    c = at;
                }
            }
            answer[j] = c < none ? c - 3 : n - (a < none ? 1 : 0) - (b < none ? 1 : 0);  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] h = new int[n];
        int[] r = new int[q];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int i = 0; i < q; i++) r[i] = in.nextInt();
        int[] answer = heightsCleared(n, h, q, r);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < q; i++) text.append(answer[i]).append(i + 1 < q ? ' ' : '\n');
        System.out.print(text);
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
