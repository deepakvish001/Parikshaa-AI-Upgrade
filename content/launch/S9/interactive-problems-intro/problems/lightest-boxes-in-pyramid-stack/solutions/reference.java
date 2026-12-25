import java.io.*;
import java.util.*;

public class Main {
    static int asked = 0, N, K;
    static int[] WEIGHT;

    // The weight of box i. At most 2k - 1 calls.
    static int ask(int i) {
        if (++asked > 2 * K - 1 || i < 1 || i > N) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return WEIGHT[i];
    }

    // Return the weights of the k lightest boxes in increasing order.
    static int[] lightestBoxes(int n, int k) {
        PriorityQueue<int[]> heap = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
        heap.add(new int[] {ask(1), 1});
        int[] taken = new int[k];
        int size = 0;
        while (size < k) {
            int[] top = heap.poll();
            taken[size++] = top[0];  // viz: take
            if (size < k) {
                for (int child = 2 * top[1]; child <= 2 * top[1] + 1; child++) {
                    if (child <= n) heap.add(new int[] {ask(child), child});
                }
            }
        }
        return taken;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        K = in.nextInt();
        WEIGHT = new int[N + 1];
        for (int i = 1; i <= N; i++) WEIGHT[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int w : lightestBoxes(N, K)) out.append(w).append(' ');
        System.out.println(out.toString().trim());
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
